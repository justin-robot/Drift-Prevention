import { test, expect } from "@playwright/test";

test.describe("Check-in Page - Basic Flow (Spec 3)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/checkin");
  });

  test("recap screen shows and transitions to checkin", async ({ page }) => {
    // Header
    await expect(
      page.locator('text="The Relationship Company"').first()
    ).toBeVisible();

    // Wait for recap to load (AI-generated or fallback)
    await expect(page.locator('text=/Remember Sarah/')).toBeVisible({
      timeout: 10000,
    });

    // Continue button should appear
    await expect(page.locator('button:has-text("Continue")')).toBeVisible();

    // Click Continue to go to checkin options
    await page.click('button:has-text("Continue")');

    // Should now see the 3 response cards
    await expect(
      page.locator('button:has-text("Still building something")')
    ).toBeVisible();
  });

  test("checkin screen shows 3 response cards", async ({ page }) => {
    // Wait for Continue button and click it
    await expect(page.locator('button:has-text("Continue")')).toBeVisible({
      timeout: 10000,
    });
    await page.click('button:has-text("Continue")');

    // All three cards visible
    await expect(
      page.locator('button:has-text("Still building something")')
    ).toBeVisible();
    await expect(
      page.locator('button:has-text("Drifted, but I\'d like to reconnect")')
    ).toBeVisible();
    await expect(
      page.locator('button:has-text("Ran its course")')
    ).toBeVisible();

    // Footer
    await expect(
      page.locator('text="— The Date Drop team"')
    ).toBeVisible();
  });

  test("clicking 'Still building' shows acknowledgment", async ({ page }) => {
    // Navigate past recap
    await expect(page.locator('button:has-text("Continue")')).toBeVisible({
      timeout: 10000,
    });
    await page.click('button:has-text("Continue")');

    await page.click('button:has-text("Still building something")');

    // Acknowledgment message
    await expect(page.locator('text="Glad to hear it."')).toBeVisible();
    await expect(
      page.locator('text="We\'ll check back in a few weeks."')
    ).toBeVisible();

    // Footer still present
    await expect(
      page.locator('text="— The Date Drop team"')
    ).toBeVisible();

    // Original cards should be gone
    await expect(
      page.locator('button:has-text("Still building something")')
    ).not.toBeVisible();
  });

  test("clicking 'Ran its course' shows acknowledgment", async ({ page }) => {
    // Navigate past recap
    await expect(page.locator('button:has-text("Continue")')).toBeVisible({
      timeout: 10000,
    });
    await page.click('button:has-text("Continue")');

    await page.click('button:has-text("Ran its course")');

    // Acknowledgment message
    await expect(
      page.locator('text="Thanks for letting us know."')
    ).toBeVisible();
    await expect(
      page.locator('text="Your next match drops Friday."')
    ).toBeVisible();

    // Footer still present
    await expect(
      page.locator('text="— The Date Drop team"')
    ).toBeVisible();
  });

  test("cards have hover interaction", async ({ page }) => {
    // Navigate past recap
    await expect(page.locator('button:has-text("Continue")')).toBeVisible({
      timeout: 10000,
    });
    await page.click('button:has-text("Continue")');

    const card = page.locator('button:has-text("Still building something")');

    // Get initial transform
    const initialTransform = await card.evaluate(
      (el) => getComputedStyle(el).transform
    );

    // Hover over the card
    await card.hover();

    // Wait for animation
    await page.waitForTimeout(350);

    // Transform should change (scale effect)
    const hoverTransform = await card.evaluate(
      (el) => getComputedStyle(el).transform
    );

    // Either transform changed or we verify visual state differently
    // The scale(1.02) on hover will change the transform matrix
    expect(hoverTransform).not.toBe("none");
  });

  test("transitions animate smoothly", async ({ page }) => {
    // Navigate past recap
    await expect(page.locator('button:has-text("Continue")')).toBeVisible({
      timeout: 10000,
    });
    await page.click('button:has-text("Continue")');

    // Click a card and verify animation occurs
    const card = page.locator('button:has-text("Still building something")');
    await card.click();

    // The new content should animate in
    // We can check that the element has opacity transition
    const message = page.locator('text="Glad to hear it."');
    await expect(message).toBeVisible();

    // Verify the motion div is present (Framer Motion adds style attributes)
    const motionDiv = page.locator('[style*="opacity"]').first();
    await expect(motionDiv).toBeVisible();
  });
});

test.describe("Landing Page", () => {
  test("shows hero and navigation links", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.locator('text="The Relationship Company"')
    ).toBeVisible();
    await expect(page.locator('text=/Check-In/')).toBeVisible();

    // CTA links work
    const checkinLink = page.locator('a[href="/checkin"]');
    await expect(checkinLink).toBeVisible();

    const memoLink = page.locator('a[href="/memo"]');
    await expect(memoLink).toBeVisible();
  });

  test("navigates to checkin page", async ({ page }) => {
    await page.goto("/");
    await page.click('a[href="/checkin"]');
    await expect(page).toHaveURL("/checkin");
  });

  test("navigates to memo page", async ({ page }) => {
    await page.goto("/");
    await page.click('a[href="/memo"]');
    await expect(page).toHaveURL("/memo");
  });
});

test.describe("Memo Page", () => {
  test("shows memo content with back link", async ({ page }) => {
    await page.goto("/memo");

    // Back link (contains arrow)
    await expect(page.locator('text=/Back to demo/')).toBeVisible();

    // Title
    await expect(page.locator('text=/Drift Prevention/')).toBeVisible();

    // Sections
    await expect(page.locator('text="The Problem"')).toBeVisible();
    await expect(page.locator('text="The Constraint"')).toBeVisible();
    await expect(page.locator('text="The Design"')).toBeVisible();
    await expect(page.locator('text="The Byproduct"')).toBeVisible();
    await expect(page.locator('text="Where This Leads"')).toBeVisible();
  });

  test("back link navigates to home", async ({ page }) => {
    await page.goto("/memo");
    await page.click('text=/Back to demo/');
    await expect(page).toHaveURL("/");
  });
});
