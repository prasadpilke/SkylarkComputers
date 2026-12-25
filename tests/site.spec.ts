import AxeBuilder from "@axe-core/playwright";
import { courses } from "../src/data/courses";
import { studentMessages } from "../src/data/messages";
import { expect, OFFLINE, test, type Page } from "./offline";

// Runs against the production build.
const routes = ["/", ...courses.map((c) => `/courses/${c.slug}`), "/privacy", "/terms", "/refund", "/placement-support"];
const sections = ["courses", "internships", "placements", "reviews", "about", "contact"];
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

const seriousAxe = async (page: Page, inside?: string) => {
  const axe = new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).exclude("iframe");
  const { violations } = await (inside ? axe.include(inside) : axe).analyze();
  return violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
};
const stubMap = (page: Page) => page.route("https://www.google.com/**", (r) => r.fulfill({ contentType: "text/html", body: "<title>Map</title><p>Map</p>" }));
/** How far the top of a section is from the bottom of the navbar. */
const offset = (page: Page, id: string) => page.evaluate((i) => document.getElementById(i)!.getBoundingClientRect().top - document.querySelector("header")!.getBoundingClientRect().bottom, id);
const mainLink = (page: Page, name: string) => page.getByRole("navigation", { name: "Main" }).getByRole("link", { name, exact: true });

for (const theme of themes) {
  test.describe(`dark only, ${theme} OS preference`, () => {
    test.use({ colorScheme: theme, contextOptions: { reducedMotion: "reduce" } });
    for (const route of routes) {
      test(`${route}: fits 320 to 1440 px, no console errors, no serious axe violations`, async ({ page }) => {
        const errors = watch(page);
        await stubMap(page);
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
          expect(await seriousAxe(page)).toEqual([]);
        }
        await expect(page.locator("canvas")).toHaveCount(route === "/" ? 1 : 0);
        expect(errors).toEqual([]);
      });
    }
    for (const id of sections.filter((s) => s !== "reviews")) {
      test(`${id}: every tab fits and has no serious axe violations`, async ({ page }) => {
        await stubMap(page);
        await page.goto(`/#${id}`);
        const list = page.locator(`#${id}`).getByRole("tablist", { name: /^(More about|Visiting)/ });
        const names = await list.getByRole("tab").allTextContents();
        expect(names.length).toBeGreaterThan(2);
        for (const name of names) {
          const tab = list.getByRole("tab", { name, exact: true });
          await expect(async () => {
            await tab.click();
            await expect(tab).toHaveAttribute("aria-selected", "true", { timeout: 1000 });
          }).toPass();
          const panel = page.getByRole("tabpanel", { name, exact: true });
          await expect(panel).toBeVisible();
          for (const width of [320, 768, 1440]) {
            await page.setViewportSize({ width, height: 800 });
            expect(await overflowing(page), `${id} / ${name} at ${width}px`).toEqual([]);
          }
          await page.waitForTimeout(300);
          expect(await seriousAxe(page, `[id="${await panel.getAttribute("id")}"]`), name).toEqual([]);
        }
      });
    }
  });
}

test.describe("one page", () => {
  test.beforeEach(({ page }) => stubMap(page));

  test("menu links glide to each section and the menu follows the scroll", async ({ page }) => {
    const errors = watch(page);
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(mainLink(page, "Home")).toHaveAttribute("aria-current", "location");
    await page.evaluate(() => { (window as unknown as { kept: boolean }).kept = true; });
    for (const [name, id] of [["Contact", "contact"], ["Placements", "placements"], ["IT Courses", "courses"], ["Internships", "internships"], ["Reviews", "reviews"], ["About Us", "about"]]) {
      await page.evaluate(() => {
        const w = window as unknown as { passed: Set<number> };
        w.passed = new Set();
        addEventListener("scroll", () => w.passed.add(Math.round(scrollY)));
      });
      await mainLink(page, name).click();
      await expect(page).toHaveURL(new RegExp(`/#${id}$`));
      await expect.poll(async () => Math.abs(await offset(page, id)), { message: name }).toBeLessThanOrEqual(3);
      // Smooth: it passed through places between the start and the end.
      expect(await page.evaluate(() => (window as unknown as { passed: Set<number> }).passed.size)).toBeGreaterThan(4);
      await expect(mainLink(page, name)).toHaveAttribute("aria-current", "location");
      await expect(page.locator("header [aria-current]:visible")).toHaveCount(1);
    }
    // The same link works again after scrolling away.
    await page.mouse.wheel(0, 3000);
    await page.waitForTimeout(600);
    await mainLink(page, "About Us").click();
    await expect.poll(async () => Math.abs(await offset(page, "about"))).toBeLessThanOrEqual(3);
    await page.getByRole("link", { name: "Skylark Computer home" }).first().click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    expect(await page.evaluate(() => (window as unknown as { kept?: boolean }).kept)).toBe(true); // never reloaded
    expect(errors).toEqual([]);
  });

  test("a course opens without a reload, and the menu and Back return to the page", async ({ page }) => {
    const errors = watch(page);
    await page.goto("/#courses");
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => { (window as unknown as { kept: boolean }).kept = true; });
    await page.locator("#courses article").nth(4).scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const left = await page.evaluate(() => scrollY);
    await page.locator("#courses article").nth(4).getByRole("heading").getByRole("link").click();
    await expect(page).toHaveURL(/\/courses\/[a-z-]+$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    await expect(mainLink(page, "IT Courses")).toHaveAttribute("aria-current", "location");
    await page.goBack();
    await expect.poll(async () => Math.abs((await page.evaluate(() => scrollY)) - left)).toBeLessThanOrEqual(3);
    await page.goForward();
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    await mainLink(page, "Placements").click();
    await expect(page).toHaveURL(/\/#placements$/);
    await expect.poll(async () => Math.abs(await offset(page, "placements"))).toBeLessThanOrEqual(3);
    expect(await page.evaluate(() => (window as unknown as { kept?: boolean }).kept)).toBe(true);
    expect(errors).toEqual([]);
  });

  test("old addresses open the matching section", async ({ page }) => {
    for (const id of sections) {
      await page.goto("about:blank");
      await page.goto(`/${id}`);
      await expect(page).toHaveURL(new RegExp(`/#${id}$`));
      await expect.poll(async () => Math.abs(await offset(page, id)), { message: id }).toBeLessThanOrEqual(3);
    }
  });

  test("a menu link pressed with the keyboard moves the focus into the section", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await mainLink(page, "Contact").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#contact")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.locator("#contact a").first()).toBeFocused();
  });

  test("the phone menu closes and lands on the section", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/");
    await expect(async () => {
      await page.getByRole("button", { name: "Open menu" }).click();
      await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible({ timeout: 1000 });
    }).toPass();
    expect(await overflowing(page)).toEqual([]);
    await page.waitForTimeout(400);
    expect(await seriousAxe(page, "header")).toEqual([]);
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Reviews" }).click();
    await expect(page.getByRole("navigation", { name: "Mobile" })).toHaveCount(0);
    await expect.poll(async () => Math.abs(await offset(page, "reviews"))).toBeLessThanOrEqual(3);
  });
});

test("a dialog leaves the navbar and the page where they were", async ({ playwright, baseURL }) => {
  const browser = await playwright.chromium.launch({ ignoreDefaultArgs: ["--hide-scrollbars"] }); // real scrollbars take up space
  try {
    const page = await browser.newPage({ baseURL, viewport: { width: 1440, height: 800 } });
    await stubMap(page);
    await page.goto("/#placements");
    await page.waitForLoadState("networkidle");
    const place = () => page.evaluate(() => ["header", "#placements h2", "#placements", "footer"].map((q) => {
      const { left, top, width } = document.querySelector(q)!.getBoundingClientRect();
      return [q, Math.round(left), Math.round(top), Math.round(width)];
    }));
    await page.waitForTimeout(800);
    const before = await place();
    expect(before[0]).toEqual(["header", 0, 0, 1425]);
    await page.getByRole("button", { name: "Book Demo", exact: true }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    expect(await place()).toEqual(before);
    await page.mouse.move(20, 700);
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(300);
    expect(await place()).toEqual(before); // the page behind stays still
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    expect(await place()).toEqual(before);
  } finally {
    await browser.close();
  }
});

test("mega menu works by keyboard", async ({ page }) => {
  await page.goto("/privacy");
  const trigger = page.getByRole("button", { name: "Course menu" });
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
  await page.goto("/#contact");
  const box = page.locator("#contact").getByRole("combobox", { name: "Course" });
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
    await expect(page.getByRole("region", { name: "Skylark in numbers" }).getByText("10,000+", { exact: true })).toBeVisible();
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
  await page.locator("#courses").getByRole("button", { name: "Download Syllabus" }).click();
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
  await page.goto("/privacy");
  await expect(page.getByRole("dialog", { name: "Request a call back" })).toBeVisible({ timeout: 75_000 });
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("memory stays flat over ten route changes", async ({ page }) => {
  const errors = watch(page);
  await page.goto("/courses/iot");
  const cdp = await page.context().newCDPSession(page);
  const heap = async () => {
    await cdp.send("HeapProfiler.collectGarbage");
    return (await cdp.send("Runtime.getHeapUsage")).usedSize / 1048576;
  };
  let early = 0;
  for (let i = 0; i < 5; i++) {
    if (i === 1) early = await heap();
    for (const [link, url] of [[mainLink(page, "Internships"), "**/#internships"], [page.locator("footer").getByRole("link", { name: "Terms" }), "**/terms"]] as const) {
      await link.click();
      await page.waitForURL(url);
      await page.waitForTimeout(1200);
    }
  }
  const late = await heap();
  console.log(`JS heap after 2 and 10 route changes: ${early.toFixed(1)} MB, ${late.toFixed(1)} MB`);
  expect(late).toBeLessThan(early * 1.35 + 5);
  expect(errors).toEqual([]);
});

test("pending claims never reach production", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(/Sample slot|Student name|Alumni name|Trainer name|hidden in production/)).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Find us on Google" })).toBeVisible();
});

test("every course in the menu has a working page", async ({ request }) => {
  expect(courses).toHaveLength(14);
  for (const c of courses) expect((await request.get(`/courses/${c.slug}`)).status(), c.slug).toBe(200);
});

test("placements: wall filters, records and FAQ work", async ({ page }) => {
  const errors = watch(page);
  await page.goto("/#placements");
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

  const tab = (name: string) => page.locator("#placements").getByRole("tab", { name, exact: true }).click();
  await tab("Records");
  await page.getByRole("button", { name: "2024", exact: true }).click();
  await page.getByPlaceholder(/Search records/).fill("neha verma");
  await expect(page.getByText(/Showing 1 of 1 records for 2024/)).toBeVisible();

  await tab("Questions");
  await page.getByRole("button", { name: "Show all questions" }).click();
  await page.getByRole("button", { name: "Is a job guaranteed?" }).click();
  await expect(page.getByText(/We prepare you and help you apply/)).toBeVisible();
  expect(errors).toEqual([]);
});

test("the pill in the menu stays level while the page scrolls and ends on the right link", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await stubMap(page);
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  for (const [name, id] of [["Contact", "contact"], ["Internships", "internships"]]) {
    // The pill may slide sideways between links, never up or down.
    const drift = page.evaluate(() => new Promise<number>((done) => {
      const t0 = performance.now(), link = document.querySelector('nav[aria-label="Main"] a')!;
      let worst = 0;
      const tick = () => {
        const pill = document.querySelector('nav[aria-label="Main"] span.-z-10')?.getBoundingClientRect(), a = link.getBoundingClientRect();
        if (pill) worst = Math.max(worst, Math.abs(pill.top + pill.height / 2 - a.top - a.height / 2));
        if (performance.now() - t0 < 1800) requestAnimationFrame(tick); else done(worst);
      };
      tick();
    }));
    await mainLink(page, name).click();
    expect(await drift).toBeLessThan(2);
    await expect.poll(() => offset(page, id).then(Math.abs)).toBeLessThan(4);
    await expect.poll(() => page.evaluate((i) => {
      const link = document.querySelector(`nav[aria-label="Main"] a[href="/#${i}"]`)!.getBoundingClientRect(), pill = document.querySelector('nav[aria-label="Main"] span.-z-10')!.getBoundingClientRect();
      return Math.round(Math.abs(link.left + link.width / 2 - pill.left - pill.width / 2));
    }, id)).toBeLessThan(3);
  }
});

test("every social button opens its page in a new tab", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await stubMap(page);
  await page.goto("/");
  const pages = {
    Facebook: "https://www.facebook.com/share/1AGYBcdZJf/",
    Instagram: "https://www.instagram.com/skylark__computers",
    LinkedIn: "https://www.linkedin.com/in/skylark-computer-3a019161",
  };
  for (const [name, href] of Object.entries(pages)) {
    const links = page.getByRole("link", { name, exact: true });
    await expect(links).toHaveCount(3); // call strip, contact section, footer
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  }
  await expect(page.getByRole("img", { name: /not added yet/ })).toHaveCount(0);
});

test("the header fits at laptop and tablet widths", async ({ page }) => {
  for (const width of [1024, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/privacy");
    const header = page.locator("header");
    expect(await header.evaluate((el) => el.scrollWidth <= el.clientWidth && el.getBoundingClientRect().height < 100)).toBeTruthy();
    for (const link of await header.getByRole("navigation", { name: "Main" }).getByRole("link").all()) expect(await link.evaluate((el) => getComputedStyle(el).whiteSpace)).toBe("nowrap");
  }
});

test("navbar search finds courses and batch timings", async ({ page }) => {
  await page.goto("/privacy");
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

test("track finder, internship tabs, all messages and syllabus toggle work", async ({ page }) => {
  const errors = watch(page);
  await page.goto("/");
  await expect(async () => {
    await page.getByRole("button", { name: /^Work with data/ }).click();
    await expect(page.locator("#courses article")).toHaveCount(4, { timeout: 2000 });
  }).toPass();
  await expect(async () => {
    await page.getByRole("tab", { name: "MySQL Database" }).click();
    await expect(page.getByRole("link", { name: "View the matching course" })).toHaveAttribute("href", "/courses/database", { timeout: 2000 });
  }).toPass();
  await page.getByRole("button", { name: "Show all messages" }).click();
  await expect(page.getByText("Reply from Madhavi Ma'am")).toHaveCount(studentMessages.filter((m) => m.reply).length);
  for (const m of studentMessages) await expect(page.locator("#reviews").getByText(m.name, { exact: true })).toBeVisible();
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
  const res = await request.get("/terms");
  expect(res.headers()["content-security-policy"]).toContain("font-src 'self' data:");
  expect(res.headers()["x-frame-options"]).toBe("DENY");
  expect((await request.get("/opengraph-image")).headers()["content-type"]).toBe("image/png");
});
