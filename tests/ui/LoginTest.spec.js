import {test , expect} from '@playwright/test'
import { type } from 'node:os';

test('opening browser' , {
    annotation:{
        type:'open application',
        description:"application opening code"
    },
    lock:'decleared a lock'
 },  

    async({page}) =>{
    await page.goto("https://hr.demo.horilla.com/login/?next=/");
    await expect(page).toHaveTitle(/Login - Horilla Dashboard/);

})

test('login with valid credientails',{
    details:{
        tag:'details tag',
        annotation:{
            type:' annotation type',
            description: 'annotation description'
        }
    },
    lock:'lock file'
},async ({page}) =>{
    await page.goto("https://hr.demo.horilla.com/login/?next=/")
    await expect(page).toHaveTitle(/Login - Horilla Dashboard/);
    test.abort("does not publish this is have an defect")
})