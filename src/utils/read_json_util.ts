import fs from 'fs';

export function getJSONData(pathOfJsonFile : string){
    const data = fs.readFileSync(pathOfJsonFile,'utf-8');

    const jsonData = JSON.parse(data);

    return jsonData
}  