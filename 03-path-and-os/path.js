import path from 'path';

const filePath = path.join('users', 'documents', 'learn-nodejs');
console.log(filePath);

const configPath =  path.resolve(process.cwd(), 'config', 'app.json');
console.log(configPath);

const fullPath = 'homme/user/documents/learn-nodejs/app.pdf'
console.log(path.dirname(fullPath));
console.log(path.basename(fullPath));
console.log(path.extname(fullPath));
