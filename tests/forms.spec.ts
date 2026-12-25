import { readFileSync } from "node:fs";
import path from "node:path";
import type { Download } from "@playwright/test";
import { handleEnquiry, handleOtpSend, handleSyllabus, handleSyllabusLead } from "../server/handlers";
import { ENV, fakeServices, type Fake } from "./fakes";
import { expect, test as base, type Page } from "./offline";

// The real forms in a browser, answered by the real server code. Gmail, Supabase and Slack are faked.
const test = base.extend({ baseURL: async ({ site }, run) => run(site.url) });
let fake: Fake;
let problems: string[];
let requests: string[];

test.beforeEach(async ({ page, site }) => {
  fake = fakeServices();
  problems = [];
  requests = [];
  page.on("console", (m) => /Content Security Policy/.test(m.text()) && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(e.message));
  await page.route((url) => url.origin !== site.url, (r) => r.abort());
  site.api = async (request) => {
    const { pathname } = new URL(request.url);
    requests.push(`${request.method} ${pathname}`);
    if (pathname === "/api/otp/send") return handleOtpSend(request, ENV, fake.send);
    if (pathname === "/api/syllabus-lead") return handleSyllabusLead(request, ENV);
    if (pathname === "/api/enquiry") return handleEnquiry(request, ENV);
    const pdf = async (url: URL) => new Response(new Uint8Array(readFileSync(path.join("public", url.pathname))));
    return handleSyllabus(request, ENV, pathname.slice("/api/syllabus/".length), pdf, (work) => void work);
  };
});
test.afterEach(() => {
  fake.restore();
  expect(problems).toEqual([]);
});

const EMAIL = "asha@example.com";
type Form = ReturnType<Page["locator"]>;
async function fill(form: Form, change: { mobile?: string; email?: string } = {}) {
  await form.getByLabel("Full name").fill("Asha Test");
  await form.getByLabel("Mobile number").fill(change.mobile ?? "9812345678");
  await form.getByLabel("Email", { exact: true }).fill(change.email ?? EMAIL);
  await form.getByRole("checkbox").check();
}
const choose = async (page: Page, form: Form, label: string, option: string) => {
  await form.getByRole("combobox", { name: label }).click();
  await page.getByRole("option", { name: option, exact: true }).click();
};
const press = (form: Form, name: string) => form.getByRole("button", { name, exact: true }).click();
async function enterCode(form: Form, code = fake.codeFor(EMAIL)) {
  await form.getByLabel("Email code").fill(code);
  await press(form, "Verify & Submit");
}
async function pdfName(download: Promise<Download>) {
  const file = await download;
  expect(readFileSync(await file.path()).subarray(0, 5).toString()).toBe("%PDF-");
  return file.suggestedFilename();
}
async function openForm(page: Page, button: string) {
  await expect(async () => {
    await page.getByRole("button", { name: button }).first().click();
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 2000 });
  }).toPass();
  return page.getByRole("dialog").locator("form");
}

test("contact form: a wrong code, then the right one, saves the student once", async ({ page }) => {
  await page.goto("/#contact");
  const form = page.locator("#contact form");
  await fill(form);
  await choose(page, form, "Course", "Full-Stack Java");
  await choose(page, form, "Preferred timing", "Weekend");
  await choose(page, form, "Learning mode", "Classroom in Nigdi");
  await form.getByLabel("Message (optional)").fill("Is there a weekend batch?");
  const before = (await form.boundingBox())!.height;
  await press(form, "Send OTP");
  await expect(form.getByLabel("Email code")).toBeFocused();
  expect((await form.boundingBox())!.height).toBeLessThan(before);
  await expect(form.getByRole("button", { name: /Resend OTP in \d+s/ })).toBeDisabled();

  await enterCode(form, fake.codeFor(EMAIL) === "000000" ? "111111" : "000000");
  await expect(form.getByRole("alert")).toContainText("That code is not right");
  expect(fake.rows.size).toBe(0);

  await form.getByLabel("Email code").fill(fake.codeFor(EMAIL));
  await form.getByRole("button", { name: "Verify & Submit" }).dblclick();
  await expect(page.getByText("Your request has reached us.")).toBeVisible();
  expect(fake.rows.size).toBe(1);
  expect(fake.slack).toHaveLength(1);
  expect(fake.row(EMAIL)).toMatchObject({ form_type: "registration", phone: "+919812345678", course: "Full-Stack Java", batch_preference: "Weekend", message: "Is there a weekend batch?", page_source: "/#contact" });
});

test("after one code, any syllabus downloads at one press and other forms need no code", async ({ page }) => {
  await page.goto("/courses/full-stack-java");
  let form = await openForm(page, "Download Full Syllabus");
  await fill(form);
  await press(form, "Send OTP");
  await expect(form.getByLabel("Email code")).toBeVisible();
  let download = page.waitForEvent("download");
  await enterCode(form);
  expect(await pdfName(download)).toBe("skylark-full-stack-java-syllabus.pdf");
  await expect(page.getByText("Your syllabus is downloading.")).toBeVisible();

  // Another course, after a fresh page load.
  await page.goto("/courses/iot");
  await expect(page.getByRole("button", { name: "Download Full Syllabus" })).toBeVisible();
  await page.waitForLoadState("networkidle");
  download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download Full Syllabus" }).click();
  expect(await pdfName(download)).toBe("skylark-iot-syllabus.pdf");
  await expect(page.getByRole("dialog")).toContainText("Your syllabus is downloading.");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);

  form = await openForm(page, "Book Free Demo");
  await expect(form.getByLabel("Email", { exact: true })).toHaveValue(EMAIL);
  await expect(form.getByText("no code is needed")).toBeVisible();
  await form.getByRole("checkbox").check();
  await press(form, "Submit");
  await expect(page.getByText("Your request has reached us.")).toBeVisible();

  expect(fake.mails).toHaveLength(1);
  expect(fake.rows.size).toBe(1);
  expect(fake.row(EMAIL)).toMatchObject({ form_type: "demo", course: "IoT", syllabi: ["Full-Stack Java", "IoT"] });
});

test("several students can use one computer, each with their own email", async ({ page }) => {
  const second = "second@example.com", third = "third@example.com";
  await page.goto("/#contact");
  let form = page.locator("#contact form");
  await expect(form.locator("[name=website_url]")).toHaveAttribute("readonly", "");
  await fill(form);
  await press(form, "Send OTP");
  await expect(form.getByLabel("Email code")).toBeVisible();
  await enterCode(form);

  // The contact form, straight after the first enquiry and without a reload.
  await page.getByRole("button", { name: "Send another enquiry" }).click();
  await expect(form.getByRole("button", { name: "Submit", exact: true })).toBeVisible();
  await fill(form, { email: second });
  await press(form, "Send OTP");
  await expect(form.getByText(second)).toBeVisible();
  await enterCode(form, fake.codeFor(second));
  await expect(page.getByText("Your request has reached us.")).toBeVisible();

  // The syllabus button, which already knows the second student.
  await page.goto("/courses/iot");
  await page.waitForLoadState("networkidle");
  let download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download Full Syllabus" }).click();
  await pdfName(download);
  await page.getByRole("button", { name: "Use a different email" }).click();
  form = page.getByRole("dialog").locator("form");
  await expect(form.getByLabel("Email", { exact: true })).toHaveValue("");
  await fill(form, { email: third });
  await press(form, "Send OTP");
  await expect(form.getByLabel("Email code")).toBeVisible();
  download = page.waitForEvent("download");
  await enterCode(form, fake.codeFor(third));
  await pdfName(download);

  expect(fake.mails.map((m) => m.to)).toEqual([EMAIL, second, third]);
  expect([...fake.rows.keys()]).toEqual([EMAIL, second, third]);
  expect(fake.row(second).syllabi).toEqual(["IoT"]);
  await expect.poll(() => fake.row(third).syllabi).toEqual(["IoT"]);
});

test("when the sign-in is gone, the forms ask for a code again", async ({ page, context }) => {
  await page.goto("/courses/full-stack-java");
  let form = await openForm(page, "Book Free Demo");
  await fill(form);
  await press(form, "Send OTP");
  await expect(form.getByLabel("Email code")).toBeVisible();
  await enterCode(form);
  await expect(page.getByText("Your request has reached us.")).toBeVisible();
  await context.clearCookies();
  fake.counters.clear();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  form = await openForm(page, "Book Free Demo");
  await form.getByRole("checkbox").check();
  await press(form, "Submit");
  await expect(form.getByLabel("Email code")).toBeVisible();
  await enterCode(form);
  await expect(page.getByText("Your request has reached us.")).toBeVisible();
  expect(fake.rows.size).toBe(1);

  await context.clearCookies();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  form = await openForm(page, "Download Full Syllabus");
  await expect(form.getByRole("button", { name: "Send OTP" })).toBeVisible();
});

test("Not you? clears the last student's details", async ({ page }) => {
  await page.goto("/#contact");
  const form = page.locator("#contact form");
  await fill(form);
  await press(form, "Send OTP");
  await expect(form.getByLabel("Email code")).toBeVisible();
  await enterCode(form);
  await expect(page.getByText("Your request has reached us.")).toBeVisible();
  await page.reload();
  await expect(form.getByLabel("Full name")).toHaveValue("Asha Test");
  await press(form, "Not you?");
  for (const label of ["Full name", "Mobile number"]) await expect(form.getByLabel(label)).toHaveValue("");
  await expect(form.getByRole("button", { name: "Send OTP" })).toBeVisible();
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
});

test("bad details send nothing, and a mail failure keeps what was typed", async ({ page }) => {
  await page.goto("/#contact");
  const form = page.locator("#contact form");
  await fill(form, { mobile: "1234567890" });
  await press(form, "Send OTP");
  await expect(form.getByRole("alert")).toContainText("10-digit Indian mobile");
  await form.getByLabel("Mobile number").fill("9812345678");
  await form.getByLabel("Email", { exact: true }).fill("asha@");
  await press(form, "Send OTP");
  await expect(form.getByRole("alert")).toContainText("valid email");
  expect(requests).toEqual([]);

  await form.getByLabel("Email", { exact: true }).fill(EMAIL);
  fake.mailFails = true;
  await press(form, "Send OTP");
  await expect(form.getByRole("alert")).toContainText("We could not send the code");
  await expect(form.getByRole("alert").getByRole("link", { name: "WhatsApp" })).toBeVisible();
  await expect(form.getByLabel("Full name")).toHaveValue("Asha Test");
  fake.mailFails = false;
  await press(form, "Send OTP");
  await expect(form.getByLabel("Email code")).toBeVisible();
});

test("details can be changed, and Resend OTP sends a new code", async ({ page }) => {
  await page.goto("/#contact");
  const form = page.locator("#contact form");
  await fill(form, { email: "typo@example.com" });
  await press(form, "Send OTP");
  await press(form, "Change email or mobile");
  await press(form, "Send OTP"); // nothing changed, so the first code still counts
  await expect(form.getByLabel("Email code")).toBeVisible();
  expect(fake.mails).toHaveLength(1);
  await press(form, "Change email or mobile");
  await form.getByLabel("Email", { exact: true }).fill(EMAIL);
  await press(form, "Send OTP");
  await expect(form.getByText(EMAIL)).toBeVisible();
  await form.getByRole("button", { name: "Resend OTP", exact: true }).click({ timeout: 60_000 });
  await expect(form.getByRole("button", { name: /Resend OTP in 4\ds/ })).toBeVisible();
  expect(fake.mails.map((m) => m.to)).toEqual(["typo@example.com", EMAIL, EMAIL]);
  await enterCode(form);
  await expect(page.getByText("Your request has reached us.")).toBeVisible();
});
