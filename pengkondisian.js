let umur = 25;
let punya_tiket = true;

if (umur >= 17 && punya_tiket === true) {
    console.log("Boleh masuk!");
} else if (umur >= 17 && punya_tiket === false) {
    console.log("Beli tiket dulu!");
} else {
    console.log("Maaf, belum cukup umur.");
}