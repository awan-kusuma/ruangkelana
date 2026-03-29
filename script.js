// INIT MAP
var map = L.map('map').setView([-6.8797, 109.1256], 11);

// TILE (peta dasar)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap'
}).addTo(map);


// DATA DESA (bisa kamu tambah banyak)
const desaData = [
  {
    nama: "Slawi",
    koordinat: [-6.981, 109.140],
    deskripsi: "Ibukota Kabupaten Tegal, pusat pemerintahan dan ekonomi."
  },
  {
    nama: "Adiwerna",
    koordinat: [-6.959, 109.132],
    deskripsi: "Dikenal sebagai daerah perdagangan sejak zaman dahulu."
  },
  {
    nama: "Dukuhwaru",
    koordinat: [-7.020, 109.150],
    deskripsi: "Wilayah dengan sejarah pemukiman tradisional."
  }
];

// LOOP MARKER
desaData.forEach(desa => {
  L.marker(desa.koordinat)
    .addTo(map)
    .bindPopup(`
      <h3>${desa.nama}</h3>
      <p>${desa.deskripsi}</p>
    `);
});


// QUIZ
function startQuiz() {
  let score = 0;

  let q1 = prompt("Ibukota Kabupaten Tegal?");
  if (q1.toLowerCase() === "slawi") score++;

  let q2 = prompt("Daerah perdagangan terkenal?");
  if (q2.toLowerCase() === "adiwerna") score++;

  if (score === 2) {
    document.getElementById("quiz-result").innerText = "Sempurna! 🎉 Kamu dapat sertifikat!";
  } else {
    document.getElementById("quiz-result").innerText = "Skor: " + score;
  }
}

var icon = L.icon({
  iconUrl: 'pin.png',
  iconSize: [30, 30]
});