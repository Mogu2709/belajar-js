// Ambil elemen dari halaman
const judul = document.getElementById('judul')
const tombol = document.querySelector('.tombol')
const semuaParagraf = document.querySelectorAll('p')

// Ubah konten
judul.textContent = 'Teks baru!'
judul.innerHTML = '<strong>Teks tebal!</strong>'

// Ubah style
judul.style.color = 'red'
judul.style.fontSize = '32px'

// Tambah/hapus class CSS
judul.classList.add('aktif')
judul.classList.remove('aktif')
judul.classList.toggle('aktif')  // kalau ada → hapus, kalau tidak ada → tambah


// Saat tombol diklik
tombol.addEventListener('click', () => {
    console.log('Diklik!')
})

// Event lain yang sering dipakai
// 'input'    → saat user mengetik di input field
// 'change'   → saat nilai berubah
// 'submit'   → saat form disubmit
// 'mouseover'→ saat mouse hover