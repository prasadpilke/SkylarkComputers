import AxeBuilder from "@axe-core/playwright";
import { courses } from "../src/data/courses";
import { studentMessages } from "../src/data/messages";
import { expect, OFFLINE, test, type Page } from "./offline";

// Runs against the production build.
const routes = ["/", "/courses", ...courses.map((c) => `/courses/${c.slug}`), "/internships", "/placements", "/reviews", "/about", "/contact", "/privacy", "/terms", "/refund", "/placement-support"];
const widths = [320, 375, 768, 1024, 1440, 1920];
// The site is dark only; a light OS preference must change nothing.
const themes = ["light"] as const;

function watch(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

/** Elements poking past the viewport that are not inside their own clipping or scrolling box. */
const overflowing = (page: Page) =>
  page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    return [...document.querySelectorAll("body *")].filter((el) => {
      const r = el.getBoundingClientRect();
      if (!r.width || r.right <= width + 1 || getComputedStyle(el).visibility === "hidden") return false;
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowX !== "visible") return false;
      return true;
    }).map((el) => `${el.tagName}.${el.getAttribute("class")?.slice(0, 60)}`);
  });

for (const theme of themes) {
  test.describe(`dark only, ${theme} OS preference`, () => {
    test.use({ colorScheme: theme, contextOptions: { reducedMotion: "reduce" } });
    for (const route of routes) {
      test(`${route}: fits 320 to 1440 px, no console errors, no serious axe violations`, async ({ page }) => {
        const errors = watch(page);
        await page.route("https://www.google.com/**", (r) => r.fulfill({ contentType: "text/html", body: "<title>Map</title><p>Map</p>" }));
        await page.goto(route);
        await expect(page.locator("html")).toHaveClass(/(^| )dark( |$)/);
        await expect(page.getByRole("button", { name: /light and dark theme/ })).toHaveCount(0);
        await expect(page.locator("main select, main [data-theme-toggle]")).toHaveCount(0);
        for (const width of widths) {
          await page.setViewportSize({ width, height: 800 });
          expect(await overflowing(page), `${route} at ${width}px`).toEqual([]);
        }
        for (const width of [375, 1440]) {
          await page.setViewportSize({ width, height: 800 });
          await page.waitForTimeout(900); // let entrance fades finish before measuring contrast
          const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).exclude("iframe").analyze();
          const bad = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
          expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
        }
        await expect(page.locator("canvas")).toHaveCount(route === "/" ? 1 : 0);
        expect(errors).toEqual([]);
      });
    }
  });
}

test("mega menu works by keyboard", async ({ page }) => {
  await page.goto("/about");
  const trigger = page.getByRole("button", { name: "IT Courses" });
  await expect(async () => {
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(trigger).toHaveAttribute("aria-expanded", "true", { timeout: 1000 });
  }).toPass();
  await page.keyboard.press("Tab");
  await expect(page.locator("#mega-menu button").first()).toBeFocused();
  await page.getByRole("button", { name: "Database, Mobile & IoT" }).focus();
  await expect(page.locator("#mega-menu a", { hasText: "Database" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
});

test("CustomSelect works by keyboard", async ({ page }) => {
  await page.goto("/contact");
  const box = page.getByRole("combobox", { name: "Course" });
  await expect(async () => {
    await box.focus();
    await page.keyboard.press("ArrowDown");
    await expect(box).toHaveAttribute("aria-expanded", "true", { timeout: 1000 });
  }).toPass();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(box).toHaveText(courses[courses.length - 1].title);
  await page.keyboard.press("Enter");
  await page.keyboard.press("Home");
  await page.keyboard.press("Enter");
  await expect(box).toHaveText("DSA with C");
  await page.keyboard.type("iot");
  await page.keyboard.press("Enter");
  await expect(box).toHaveText("IoT");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Escape");
  await expect(box).toHaveAttribute("aria-expanded", "false");
});

test.describe("reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });
  test("shows final numbers and a still icon cloud", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("10,000+", { exact: true })).toBeVisible();
    const cloud = page.getByRole("img", { name: /Rotating cloud/ });
    await cloud.scrollIntoViewIfNeeded();
    await page.waitForLoadState("networkidle"); // icons load when the cloud comes into view
    await page.waitForTimeout(800);
    const before = await cloud.screenshot();
    await page.waitForTimeout(800);
    expect((await cloud.screenshot()).equals(before)).toBeTruthy();
  });
});

test("home: course filter, syllabus button, roadmap and dialogs work", async ({ page }) => {
  const errors = watch(page);
  await page.goto("/");
  const search = page.getByPlaceholder(/Filter courses/);
  await expect(async () => {
    await search.fill("");
    await search.fill("gradle");
    await expect(page.locator("#courses article")).toHaveCount(1, { timeout: 2000 });
  }).toPass();
  await page.getByRole("button", { name: "Download Syllabus" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page).toHaveURL(/\/$/);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: /Domain Internship$/ }).first().click();
  await expect(page.getByText("A guided project with reviews")).toBeVisible();
  for (const name of [/^Preview Sample: Course/, "Play campus video", /Java & Spring Boot interview/]) {
    await page.getByRole("button", { name }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

// Real time on purpose: a faked clock stalls the exit animation.
test("the call back popup opens after a minute and can be closed", async ({ page }) => {
  test.setTimeout(150_000);
  await page.goto("/about");
  await expect(page.getByRole("dialog", { name: "Request a call back" })).toBeVisible({ timeout: 75_000 });
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("memory stays flat over ten route changes", async ({ page }) => {
  const errors = watch(page);
  await page.goto("/about");
  const cdp = await page.context().newCDPSession(page);
  const heap = async () => {
    await cdp.send("HeapProfiler.collectGarbage");
    return (await cdp.send("Runtime.getHeapUsage")).usedSize / 1048576;
  };
  let early = 0;
  for (let i = 0; i < 5; i++) {
    if (i === 1) early = await heap();
    for (const name of ["Internships", "About Us"]) {
      await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name }).click();
      await page.waitForURL(`**/${name.split(" ")[0].toLowerCase()}`);
      await page.waitForTimeout(1200);
    }
  }
  const late = await heap();
  console.log(`JS heap after 2 and 10 route changes: ${early.toFixed(1)} MB, ${late.toFixed(1)} MB`);
  expect(late).toBeLessThan(early * 1.35 + 5);
  expect(errors).toEqual([]);
});

test("pending claims never reach production", async ({ page }) => {
  for (const route of ["/", "/placements", "/reviews", "/about", "/contact"]) {
    await page.goto(route);
    await expect(page.getByText(/Sample slot|Student name|Alumni name|Trainer name|hidden in production/)).toHaveCount(0);
  }
  await page.goto("/reviews");
  await expect(page.getByRole("link", { name: "Find us on Google" })).toBeVisible();
});

test("every course in the menu has a working page", async ({ page, request }) => {
  await page.goto("/about");
  expect(courses).toHaveLength(14);
  for (const c of courses) expect((await request.get(`/courses/${c.slug}`)).status(), c.slug).toBe(200);
});

test("placements: wall filters, records, carousel and FAQ work", async ({ page }) => {
  const errors = watch(page);
  await page.goto("/placements");
  const wall = page.locator("#placement-wall");
  await expect(async () => {
    await wall.getByRole("button", { name: /^Oct 2026/ }).click();
    await expect(wall.getByText(/Showing 6 of 6 placed students/)).toBeVisible({ timeout: 2000 });
  }).toPass();
  await wall.getByRole("button", { name: /^Java & Spring Boot/ }).click();
  await expect(wall.getByText(/Showing 2 of 2/)).toBeVisible();
  await wall.getByRole("button", { name: /^All months/ }).click();
  await wall.getByRole("button", { name: /^All tracks/ }).click();
  await wall.getByRole("button", { name: "Show more (16 left)" }).click();
  await expect(wall.getByText(/Showing 20 of 26/)).toBeVisible();
  await wall.getByPlaceholder("Search by name, role or company").fill("wipro");
  await expect(wall.getByText(/Showing 2 of 2/)).toBeVisible();
  await wall.getByRole("button", { name: /Akash More/ }).click();
  await expect(page.getByRole("dialog")).toContainText("Sample profile");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);

  await page.getByRole("button", { name: "2024", exact: true }).click();
  await page.getByPlaceholder(/Search records/).fill("neha verma");
  await expect(page.getByText(/Showing 1 of 1 records for 2024/)).toBeVisible();

  await page.getByRole("button", { name: "Next reviews" }).click();
  await expect(page.getByText(studentMessages[2].message)).toBeVisible();

  await page.getByRole("button", { name: "Show all questions" }).click();
  await page.getByRole("button", { name: "Is a job guaranteed?" }).click();
  await expect(page.getByText(/We prepare you and help you apply/)).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("the header fits at laptop and tablet widths", async ({ page }) => {
  for (const width of [1024, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/about");
    const header = page.locator("header");
    expect(await header.evaluate((el) => el.scrollWidth <= el.clientWidth && el.getBoundingClientRect().height < 100)).toBeTruthy();
    for (const link of await header.getByRole("navigation", { name: "Main" }).getByRole("link").all()) expect(await link.evaluate((el) => getComputedStyle(el).whiteSpace)).toBe("nowrap");
  }
});

test("navbar search finds courses and batch timings", async ({ page }) => {
  await page.goto("/about");
  const search = page.locator("header").getByRole("searchbox", { name: "Search courses or batches" });
  await expect(async () => {
    await search.fill("");
    await search.fill("iot");
    await expect(page.locator("header").getByRole("link", { name: "IoT", exact: true })).toBeVisible({ timeout: 2000 });
  }).toPass();
  await page.keyboard.press("Escape");
  await expect(page.locator("header").getByRole("link", { name: "IoT", exact: true })).toHaveCount(0);
  await search.fill("weekend");
  await page.locator("header").getByRole("link", { name: /Weekend/ }).first().click();
  await expect(page).toHaveURL(/\/courses\/.+#batches$/);
});

test("hero phrase rotates without moving the page", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  const actions = page.getByRole("link", { name: "Explore IT Courses" });
  await page.waitForTimeout(1200);
  const before = (await actions.boundingBox())!.y;
  await expect(page.locator("h1 span[aria-hidden] > span:not(.invisible)")).toHaveText("DSA & Logic Building.", { timeout: 6000 });
  await page.waitForTimeout(600);
  expect((await actions.boundingBox())!.y).toBe(before);
});

test("track finder, internship tabs, review filter and syllabus toggle work", async ({ page }) => {
  const errors = watch(page);
  await page.goto("/courses");
  await expect(async () => {
    await page.getByRole("button", { name: /^Work with data/ }).click();
    await expect(page.locator("#catalog article")).toHaveCount(4, { timeout: 2000 });
  }).toPass();
  await page.goto("/internships");
  await expect(async () => {
    await page.getByRole("tab", { name: "MySQL Database" }).click();
    await expect(page.getByRole("link", { name: "View the matching course" })).toHaveAttribute("href", "/courses/database", { timeout: 2000 });
  }).toPass();
  await page.goto("/reviews");
  await expect(page.getByText("Reply from Madhavi Ma'am")).toHaveCount(studentMessages.filter((m) => m.reply).length);
  for (const m of studentMessages) await expect(page.getByText(m.name, { exact: true })).toBeVisible();
  await expect(page.getByText(/sample review/i)).toHaveCount(0);
  await page.goto("/courses/full-stack-web-development");
  const modules = page.locator("main button[aria-expanded]").filter({ hasText: "MOD-" });
  await expect(async () => {
    await page.getByRole("button", { name: "Expand All" }).click();
    await expect(page.getByRole("button", { name: "Collapse All" })).toBeVisible({ timeout: 2000 });
  }).toPass();
  for (const m of await modules.all()) await expect(m).toHaveAttribute("aria-expanded", "true");
  expect(await modules.count()).toBeGreaterThanOrEqual(6);
  expect(errors).toEqual([]);
});

test("every course has complete data", () => {
  for (const c of courses) {
    expect(c.beforeAfterOutcomes, c.slug).toHaveLength(4);
    expect(c.syllabusModules.length, c.slug).toBeGreaterThanOrEqual(6);
    expect(c.capstoneProjects, c.slug).toHaveLength(3);
    expect(c.faqs.length, c.slug).toBeGreaterThanOrEqual(4);
    for (const v of [c.longOverview, c.duration, c.thumbnail?.src, ...c.capstoneProjects.flatMap((p) => [p.features, p.deliverable]), ...c.faqs.map((f) => f.a)]) expect(v, c.slug).toBeTruthy();
  }
});

test("the server guards the syllabus PDFs and accepts only POST enquiries", async ({ request }) => {
  test.skip(OFFLINE, "needs the Pages server");
  expect((await request.get("/syllabi/full-stack-java.pdf")).status()).toBe(404);
  expect((await request.get("/api/syllabus/full-stack-java")).status()).toBe(401);
  expect((await request.get("/api/syllabus/not-a-course?token=x")).status()).toBe(404);
  for (const url of ["/api/otp/send", "/api/enquiry", "/api/syllabus-lead"]) expect((await request.get(url)).status()).toBe(405);
});

test("static export keeps the security headers", async ({ request }) => {
  const res = await request.get("/about");
  expect(res.headers()["content-security-policy"]).toContain("font-src 'self' data:");
  expect(res.headers()["x-frame-options"]).toBe("DENY");
  expect((await request.get("/opengraph-image")).headers()["content-type"]).toBe("image/png");
});
