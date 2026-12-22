//In this file we will have an object literal which store the information of multiple envs

type envInfo = 'qa'|'uat'|'dev'

const environments = {
    'qa':{
        'apiBaseURL':'http://64.227.160.186:9000/',
        'uiBaseURL':'http://phoenix.techwithjatin.com/'
    },

    'uat':{
        'apiBaseURL':'http://64.227.160.186:9000/',
        'uiBaseURL':'http://phoenix.techwithjatin.com/'
    },

      'dev':{
        'apiBaseURL':'http://64.227.160.186:9000/',
        'uiBaseURL':'http://phoenix.techwithjatin.com/'
    }

}

const envName = (process.env.ENV ?? 'qa').toLowerCase() as envInfo

if(environments[envName] == undefined){
    throw new Error('Invalid Environment Please Select QA, UAT, DEV')
}

export const ENV = environments[envName]