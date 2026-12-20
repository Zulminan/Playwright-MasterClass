import {test,expect} from '@playwright/test'

const users = [
    {"role":"FD","username":"iamfd","url":/frontdesk\/dashboard/},
    {role:'SUP',username:'iamsup',url:/supervisor\/dashboard/},
    {role:'ENG',username:'iameng',url:/engineer\/dashboard/},
    {role:'QC',username:'iamqc',url:/qc\/dashboard/}
]

for(const user of users){

    test(`Verify if ${user.role} is able to login into the site`, async({page})=>{

        await page.goto('http://phoenix.techwithjatin.com')

    await page.getByRole('textbox',{name:'Username'}).clear()

    await page.getByRole('textbox',{name:'Username'}).fill(user.username)

        await page.getByRole('textbox',{name:'Password'}).clear()

    await page.getByRole('textbox',{name:'Password'}).fill('password')

    await page.getByRole('button',{name:'Sign in'}).click()

    await expect(page).toHaveURL(user.url)

    })
    
}