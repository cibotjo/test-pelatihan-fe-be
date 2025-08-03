/**
 * Script untuk menjalankan server dengan memastikan direktori uploads ada
 */
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

// Pastikan direktori uploads ada
const uploadsDir = path.join(__dirname, 'uploads');

if (!fs.existsSync(uploadsDir)) {
  console.log('Membuat direktori uploads...');
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('Direktori uploads berhasil dibuat!');
} else {
  console.log('Direktori uploads sudah ada.');
}

// Jalankan server
console.log('Menjalankan server...');
const server = spawn('node', ['app.js'], { stdio: 'inherit' });

server.on('close', (code) => {
  console.log(`Server berhenti dengan kode: ${code}`);
});

// Tangani sinyal untuk mematikan server dengan bersih
process.on('SIGINT', () => {
  console.log('Mematikan server...');
  server.kill('SIGINT');
});

process.on('SIGTERM', () => {
  console.log('Mematikan server...');
  server.kill('SIGTERM');
});