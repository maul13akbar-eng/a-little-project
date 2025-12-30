
console.log('hallo broo');

const tombol = document.getElementById('Lupa');
if (Lupa) {
  tombol.addEventListener('click', function () {
    const username = document.getElementById('username')?.value ?? '';
    const password = document.getElementById('password')?.value ?? '';

    if (username === 'maul' && password === '1234') {
      alert('Selamat datang, ' + username + '!');
      
    } else {
      alert('Username atau password salah!');
    }
  });
} else {
  console.warn('Tombol login (#) tidak ditemukan.');
}