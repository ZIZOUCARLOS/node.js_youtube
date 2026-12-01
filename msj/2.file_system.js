import fs from 'fs';

const stats = fs.statSync('./archivo.txt');

console.log(
    stats.isFile() ? 'Es un archivo' : 'No es un archivo'
);
console.log(
    stats.isDirectory() ? 'Es un directorio' : 'No es un directorio'
);
console.log(
    stats.isSymbolicLink() ? 'Es un enlace simbolico' : 'No es un enlace simbolico'
);
