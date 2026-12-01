import fs from 'node:fs/promises';
// Promesas
console.log('Leyendo el primer archivo...');
const text = fs.readFile('./archivo.txt', 'utf-8')
    .then((text) => {
        console.log('Primer Texto:', text);
    });
console.log('Realizando algunas cosas mientras se ejecuta la asincronía...');

console.log('Leyendo el segundo archivo...');
const text2 = fs.readFile('./archivo2.txt', 'utf-8')
    .then((text2) => {
        console.log('Segundo Texto:', text2);
    });