import {test , expect} from '@playwright/test'

test('opening browser' , async({page}) =>{
    await page.goto("https://hr.demo.horilla.com/login/?next=/");
    await expect(page).toHaveTitle(/Login - Horilla Dashboard/);

})