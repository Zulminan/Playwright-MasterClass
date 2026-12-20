import {test,expect} from '@playwright/test'

test('Verify if the user is able to login', async ({request})=>{

const response = await request.post('http://64.227.160.186:9000/v1/login',{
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

})