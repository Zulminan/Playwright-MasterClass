import {test,expect} from '@playwright/test'

import {getJSONData} from '../../src/utils/read_json_util'


const users = getJSONData('src/data/users.json')

for(const user of users){

    test(`Verify if login API works for ${user.role}`, async ({request})=>{

const response = await request.post('v1/login',{
    data:
    {
    username: user.username, 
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

}

