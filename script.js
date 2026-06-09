// DATA PRODUK
const produk = [
  {
    nama: "Somethinc",
    skor: 92
  },

  {
    nama: "Scarlett",
    skor: 89
  },

  {
    nama: "Glad2Glow",
    skor: 85
  }
];

// TAMPILKAN HASIL
let hasil = "";

produk.forEach((item, index) => {

  hasil += `
  
  <tr>
    <td>${index + 1}</td>
    <td>${item.nama}</td>
    <td>${item.skor}</td>
  </tr>

  `;

});

document.getElementById("hasil-ranking").innerHTML = hasil;