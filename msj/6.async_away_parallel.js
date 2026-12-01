import fs from 'node:fs/promises';
//Promesas paralelas, se ejecutan al mismo tiempo, no una después de la otra
console.log('Leyendo los archivos en paralelo...');

Promise.all([
    fs.readFile('./archivo.txt', 'utf-8'),
    fs.readFile('./archivo2.txt', 'utf-8')
]).then(([text, text2]) => {
    console.log('Primer Texto:', text);
    console.log('Segundo Texto:', text2);
});