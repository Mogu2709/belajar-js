// FUNGSI

function hitungRata(nilaiMatematika, nilaiBahasa, nilaiIPA){
    let nilaiRata = (nilaiMatematika + nilaiBahasa + nilaiIPA) / 3;
    return nilaiRata;
}

function tentukanGrade(nilaiRata){
    if(nilaiRata >= 90){
        return "A"
    }else if(nilaiRata >= 80){
        return "B"
    }else if(nilaiRata >= 70){
        return "C"
    }else if(nilaiRata >= 60){
        return "D"
    }else {
        return "E"
    }
}

function cetakLaporan(nama, nilaiRata){
    return `Siswa: ${nama} | Rata-rata: ${nilaiRata} | Grade: ${tentukanGrade(nilaiRata)}`
}

console.log(cetakLaporan('Mogu',hitungRata(85,90,78).toFixed(2) ))
console.log(cetakLaporan('Souka',hitungRata(60,55,70).toFixed(2) ))
console.log(cetakLaporan('Frieren',hitungRata(95,98,100).toFixed(2) ))
