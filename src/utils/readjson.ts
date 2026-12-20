import fs from 'fs';

const data = fs.readFileSync('src/data/users.json','utf-8')

console.log(data)