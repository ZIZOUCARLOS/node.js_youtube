import fs from 'fs';
// metodo sincrono = readFileSync
// console.log('Leyendo el primer archivo...');
// const text = fs.readFileSync('./archivo.txt', 'utf-8');

// console.log(text);

// console.log('Leyendo el segundo archivo...');
// const text2 = fs.readFileSync('./archivo2.txt', 'utf-8');

// console.log(text2);

// metodo asincrono = readFile

console.log('Leyendo el primer archivo...');
const text = fs.readFile('./archivo.txt', 'utf-8', (err, text) => { // Se debe de ejecutar el callback para que se ejecute la lectura del archivo, función que se ejecuta cuando termina la lectura de la asincronía
console.log('Primer Texto:', text);
})
console.log('Realizando algunas cosas mientras se ejecuta la asincronía...');

console.log('Leyendo el segundo archivo...');
const text2 = fs.readFile('./archivo2.txt', 'utf-8', (err, text2) => { // Se debe de ejecutar el callback para que se ejecute la lectura del archivo
console.log('Segundo Texto:', text2);
})




