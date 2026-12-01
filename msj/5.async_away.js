import fs from 'node:fs/promises';
// async/await
console.log('Leyendo el primer archivo...');
const text = await fs.readFile('./archivo.txt', 'utf-8');
console.log('Primer Texto:', text);

console.log('Realizando algunas cosas mientras se ejecuta la asincronía...');

console.log('Leyendo el segundo archivo...');
const text2 = await fs.readFile('./archivo2.txt', 'utf-8');
console.log('Segundo Texto:', text2);