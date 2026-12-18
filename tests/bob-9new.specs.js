const { test,expect} = require('@playwright/test');

test('sreenshot of login page', async({page})=>{
await page.goto("https://bank-of-brothers.vercel.app/login");
const username= await page.getByLabel("Username");
await expect(username).toBeVisible();
const password= page.getByLabel("Password");
await expect(password).toBeVisible();
await page.getByLabel("Password").isVisible();
const signin =await page.locator(".btn");
await expect(signin).toBeEnabled();
const forgotpwd=await page.getByTestId("link-forgot-password");
await expect(forgotpwd).toBeEnabled();
const createaccount=await page.locator(".btn-block");
await expect(createaccount).toBeVisible();

await page.screenshot({path: 'loginpage.png'});

});

test('No hint text or placeholder credentials are shown on the page', async({page})=>{
await page.goto("https://bank-of-brothers.vercel.app/login");
const username= await page.getByLabel("Username");
const password= page.getByLabel("Password");

await expect(username).toHaveAttribute('placeholder','');
await expect(password).toHaveAttribute('placeholder','');


await page.screenshot({path:'nohintext.png'});

});

test('Submitting with an empty username or password shows "Username and password are required"', async({page})=>{
await page.goto("https://bank-of-brothers.vercel.app/login");
await page.locator(".btn").click();
console.log(await page.locator('text=Username and password are required').textContent());

});

test('Wrong password shows "Invalid username or password. X attempts remaining.', async({page})=>{
await page.goto("https://bank-of-brothers.vercel.app/login");
await page.locator("#username").fill("Sumanv1096");
await page.locator("#password").fill("ASDFGHJ");
await page.locator(".btn").click();
console.log(await page.locator('.alert-error').textContent());

});

test.only('Unknown username shows "Invalid username or password" (no attempts count)', async({page})=>{
await page.goto("https://bank-of-brothers.vercel.app/login");
await page.locator("#username").fill("Sumanv1097");
await page.locator("#password").fill("Suman@123");
await page.locator(".btn").click();
console.log(await page.locator('.alert-error').textContent());

});

test('Username is not case-sensitive (ADMIN works like admin)', async({page})=>{
await page.goto("https://bank-of-brothers.vercel.app/login");
await page.locator("#username").fill("ADMIN");
await page.locator("#password").fill("admin123");
await page.locator(".btn").click();

await page.locator('.otp-row .otp-box').first().fill('1');
await page.locator('.otp-row .otp-box').nth(1).fill('2');
await page.locator('.otp-row .otp-box').nth(2).fill('3');
await page.locator('.otp-row .otp-box').nth(3).fill('4');
await page.locator('.otp-row .otp-box').nth(4).fill('5');
await page.locator('.otp-row .otp-box').nth(5).fill('6');
await page.locator('.otp-row .otp-box').nth(6).fill('7');
await page.locator('.otp-row .otp-box').nth(7).fill('8');

await page.locator('button.btn').nth(1).click();

console.log(await page.title());

});

test('Correct username + password goes to the 2FA page (/verify-otp), not straight to the dashboard', async({page})=>{
await page.goto("https://bank-of-brothers.vercel.app/login");
await page.locator("#username").fill("ADMIN");
await page.locator("#password").fill("admin123");
await page.locator(".btn").click();

await expect(page).toHaveURL("https://bank-of-brothers.vercel.app/verify-otp");
await expect(page.locator('text=Two-factor authentication')).toBeVisible();
console.log(await page.title());

});


