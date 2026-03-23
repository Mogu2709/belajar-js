//  LATIHAN 2 | SISTEM DISKON TOKO

let totalBelanja = 200000;
let isMember = false;

if (totalBelanja >= 500000 && isMember === true){
    let totalAkhir = totalBelanja * 0.20
    console.log(`Selamat! Diskon 20%, anda hemat Rp.${totalAkhir}`)
}else if (totalBelanja >= 500000 && isMember === false){
    let totalAkhir = totalBelanja * 0.10
    console.log(`Selamat! Diskon 10%, anda hemat Rp.${totalAkhir} | Daftar member untuk diskon lebih besar!`)
}else if (totalBelanja < 500000 && isMember === true){
    let totalAkhir = totalBelanja * 0.05
    console.log(`Selamat! Diskon 5%, anda hemat Rp.${totalAkhir} khusus member`)
}else {
    console.log("Belanja minimal 500.000 untuk dapat diskon");
}