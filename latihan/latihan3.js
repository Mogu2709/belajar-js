// LAPORAN TOKO

const produk = [
    { nama: "Baju", harga: 150000, stok: 10 },
    { nama: "Celana", harga: 200000, stok: 0 },
    { nama: "Sepatu", harga: 350000, stok: 5 },
    { nama: "Topi", harga: 75000, stok: 0 },
    { nama: "Tas", harga: 450000, stok: 3 }
];

// TUGAS
let totalNilai = 0
// 1.) Menampilkan semua data
produk.forEach((item, index) => {
    // 2.) menjumlahkan totalNilai
    totalNilai = totalNilai + (item.harga *  item.stok)
    // 2.) Check ketersediaan stock
    if(item.stok === 0){
        item.stok = "Habis"; 
    }
    let allItem = `${index + 1}. Produk: ${item.nama} | Harga: ${item.harga} | Stok: ${item.stok}`
    

    console.log(allItem)
})
console.log(`Total nilai RP.${totalNilai}`)


