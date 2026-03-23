// Tanpa fungsi — kode duplikat 😫
let diskon1 = 150000 * 0.2
let diskon2 = 350000 * 0.2
let diskon3 = 450000 * 0.2

// Dengan fungsi — tulis sekali, pakai berkali-kali 😎
function hitungDiskon(harga) {
    return harga * 0.2
}


// 1. Function declaration — cara klasik
function sapa(nama) {
    return `Halo, ${nama}!`
}

// 2. Function expression — disimpan dalam variabel
const sapa = function(nama) {
    return `Halo, ${nama}!`
}

// 3. Arrow function — cara modern, paling sering dipakai
const sapa = (nama) => {
    return `Halo, ${nama}!`
}

// Kalau isinya cuma 1 baris, bisa disingkat
const sapa = (nama) => `Halo, ${nama}!`