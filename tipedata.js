// ADA 5 TIPE DATA UTAMA YANG WAJIB KITA TAHU:

//------ 1.) STRING | Teks, selalu dalam kutip --------
let nama = "Haku";
let kota = "Bandung";
let salam = "Halo, ${nama} dari ${kota}!" // Template literal - bisa sisipkan variable

// ---- 2.) NUMBER | Angka (bulat atau desimal) ---- 
let harga = 100000;
let diskon = 0.25;

// ---- 3.) Boolean | hanya True dan False
let sudahlogin = false;
let keranjangKosong = true;

// ---- 4.) Array | daftar nilai
let buah = ["apel", "mangga", "jeruk"];
console.log(buah[0]); // apel - index mulai dari 0

// ---- 5.) Object | kumpulan data berpasangan kunci:nilai
let user = {
    nama: "Souka",
    umur: 40,
    aktif: true
}

console.log(user.nama); // Souka
console.log(user.umur); // 40
console.log(user.aktif); // true
