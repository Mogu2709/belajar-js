// Tanpa perulangan — menyiksa!
console.log("Produk 1: Baju");
console.log("Produk 2: Celana");
console.log("Produk 3: Sepatu");
// ... sampai 100x 😭

// Dengan perulangan — elegan!
produk.forEach(item => {
    console.log(item);
});
// selesai dalam 3 baris ✅


// 1. for — kalau kamu tahu berapa kali mau ulang
for (let i = 0; i < 5; i++) {
    console.log(`Perulangan ke-${i + 1}`);
}

// 2. forEach — khusus untuk looping array
const buah = ["apel", "mangga", "jeruk"];
buah.forEach((item, index) => {
    console.log(`${index + 1}. ${item}`);
});

// 3. map — loop array dan hasilkan array BARU
const harga = [10000, 25000, 15000];
const setelahPajak = harga.map(h => h * 1.1);
console.log(setelahPajak); // [11000, 27500, 16500]