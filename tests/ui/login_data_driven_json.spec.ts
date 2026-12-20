import {test,expect} from '@playwright/test'

import {getJSONData} from '../../src/utils/read_json_util';

const users = getJSONData('src/data/users.json')

for(const user of users){

    test(`Verify if ${user.role} is able to login into the site`, async({page})=>{

        await page.goto('http://phoenix.techwithjatin.com')

    await page.getByRole('textbox',{name:'Username'}).clear()

    await page.getByRole('textbox',{name:'Username'}).fill(user.username)

        await page.getByRole('textbox',{name:'Password'}).clear()

    await page.getByRole('textbox',{name:'Password'}).fill('password')

    await page.getByRole('button',{name:'Sign in'}).click()

    await expect(page).toHaveURL(new RegExp(user.url))

    })
    
}