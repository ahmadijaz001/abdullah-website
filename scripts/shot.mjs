import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });

// Scroll through the whole page to trigger all whileInView reveal animations
// (once revealed they stay visible), then return to top.
await page.evaluate(async () => {
  const step = 700;
  for (let y = 0; y <= document.body.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 220));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(1200);

await page.screenshot({ path: "scripts/home-full.png", fullPage: true });

// A few section crops to showcase
const shots = {
  "home-hero.png": 0,
  "home-courses.png": 1750,
  "home-pricing.png": 5200,
};
for (const [file, y] of Object.entries(shots)) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(500);
  await page.screenshot({ path: `scripts/${file}` });
}

await browser.close();
console.log("screenshots saved");
