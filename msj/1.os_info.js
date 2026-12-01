// modulos nativos do node
import os from 'node:os';

console.log("Informacion del sistema operativo:", os.platform());
console.log("version:", os.release());
console.log("arquitectura", os.arch());
console.log("cpu", os.cpus());
console.log("memoria libre", os.freemem()/1024/1024);
console.log("memoria total", os.totalmem()/1024/1024);
console.log("uptime", os.uptime()/60/60);

