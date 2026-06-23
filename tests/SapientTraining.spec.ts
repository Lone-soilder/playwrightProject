import {test , expect} from '@playwright/test';


test.describe('SauceDemo Login Tests', () => {

    test('Validate successfull login' , async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');

        await page.locator('#login-button').click();

        await expect(page).toHaveURL(/inventory\.html/);
        await expect(page.locator('.title')).toHaveText('Products');

        //alternative strong assertion:
        await expect(page.locator('.inventory_list')).toBeVisible();
        
        //take a screenshot after successful login
        await page.screenshot({ path: 'screenshot.png', fullPage: true });
    });

});