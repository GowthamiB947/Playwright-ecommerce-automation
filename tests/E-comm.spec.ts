// Import test & expect from Playwright
import { test, expect } from '@playwright/test';

/*
==================================================
1️⃣ OPEN WEBSITE TEST
==================================================
*/
test('Open Website', async ({ page }) => {

  // Open website
  await page.goto('https://automationexercise.com');

  // Verify title contains text
  await expect(page).toHaveTitle(/Automation Exercise/);
});


/*
==================================================
2️⃣ OPEN LOGIN PAGE
==================================================
*/
test('Open Login Page', async ({ page }) => {

  // Navigate directly to login page
  await page.goto('https://automationexercise.com/login');

  // Verify URL contains login
  await expect(page).toHaveURL(/login/);
});


/*
==================================================
3️⃣ USER REGISTRATION (Demo)
==================================================
*/
test('User Registration (demo)', async ({ page }) => {

  // Go to login page
  await page.goto('https://automationexercise.com/login');

  // Fill signup name
  await page.fill('input[data-qa="signup-name"]', 'Test User');

  // Fill signup email
  await page.fill('input[data-qa="signup-email"]', 'test123@gmail.com');

  // Click signup button
  await page.click('button[data-qa="signup-button"]');

  // Note: Full registration flow skip (site limitation)
});


/*
==================================================
4️⃣ SEARCH PRODUCT
==================================================
*/
test('Search Product', async ({ page }) => {

  // Open homepage
  await page.goto('https://automationexercise.com');

  // Click Products menu
  await page.click('a[href="/products"]');

  // Enter search text
  await page.fill('#search_product', 'tshirt');

  // Click search button
  await page.click('#submit_search');

  // Verify results visible
  await expect(page.locator('.productinfo').first()).toBeVisible();
});



/*
==================================================
5️⃣ ADD PRODUCT TO CART
==================================================
*/
test('Add Product To Cart', async ({ page }) => {

  // Go to products page
  await page.goto('https://automationexercise.com/products');

  // Hover on product (required for button visibility)
  await page.hover('.product-image-wrapper');

  // Click Add to Cart
  await page.click('a[data-product-id="1"]');

  // Verify cart popup appears
  await expect(page.locator('#cartModal')).toBeVisible();
});


/*
==================================================
6️⃣ LOGIN USER (Demo)
==================================================
*/
test('Login User', async ({ page }) => {

  // Open login page
  await page.goto('https://automationexercise.com/login');

  // Enter email
  await page.fill('input[data-qa="login-email"]', 'test123@gmail.com');

  // Enter password
  await page.fill('input[data-qa="login-password"]', '123456');

  // Click login button
  await page.click('button[data-qa="login-button"]');

  // Note: Might fail if account doesn't exist
});


/*
==================================================
7️⃣ LOGOUT USER
==================================================
*/

test('Login + Logout User', async ({ page }) => {

  await page.goto('https://automationexercise.com');

  await page.click('a[href="/login"]');

  // ⚠️ USE VALID USER HERE
  await page.fill('input[data-qa="login-email"]', 'your_email@gmail.com');
  await page.fill('input[data-qa="login-password"]', 'your_password');

  await page.click('button[data-qa="login-button"]');

  // ✅ Wait for successful login
  await page.waitForSelector('text=Logged in as');

  // Logout
  await page.click('a[href="/logout"]');

});