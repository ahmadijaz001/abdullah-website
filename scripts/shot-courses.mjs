import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

async function settle() {
  await page.evaluate(async () => {
    const step = 700;
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 180));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
}

await page.goto("http://localhost:3000/courses", { waitUntil: "networkidle" });
await settle();
await page.screenshot({ path: "scripts/courses-index.png", fullPage: true });

await page.goto("http://localhost:3000/courses/quran-tajweed", { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.screenshot({ path: "scripts/course-tajweed.png", fullPage: false });

await browser.close();
console.log("done");
