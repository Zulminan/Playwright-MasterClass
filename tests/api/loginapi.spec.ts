import {test,expect} from '@playwright/test'

test('Verify if login API is working properly', async ({request})=>{

const response = await request.post('v1/login',{
    data:
    {
    username: "iamfd", 
    password: "password"
    },
    headers:{
        "content-type":"application/json"
    }
})

const responseBody = await response.json()

console.log(responseBody)

await expect(responseBody.message).toEqual("Success")

await expect(responseBody.data.token).toBeTruthy()

})