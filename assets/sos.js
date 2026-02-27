let skor1 = localStorage.getItem("puan1") ? parseInt(localStorage.getItem("puan1")) : 0;
let skor2 = localStorage.getItem("puan2") ? parseInt(localStorage.getItem("puan2")) : 0;

document.getElementById("puan1").innerText = "Skor1:" + skor1;
document.getElementById("puan2").innerText = "Skor2:" + skor2;


let skorTablosu = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""]];

// 00 01 02
// 10 11 12
// 20 21 22  indexleri

let oyuncu1 = "S";
let oyuncu2 = "O";


let sira = oyuncu1;

let oyunBittiMi = false;


let butonlar = document.querySelectorAll(".kutu");

butonlar.forEach(function (btn, index) {

  if (oyunBittiMi) return;

  if (btn.innerText !== "") return;

  btn.addEventListener("click", function () {

    btn.innerText = sira;

    let row = Math.floor(index / 3);
    let col = index % 3;

    skorTablosu[row][col] = sira;

    kazanmaKontrolu(row, col);
    oyunBittiKontrol();

    if (oyunBittiMi === false) {

      if (sira === oyuncu1) {
        sira = oyuncu2;
      } else {
        sira = oyuncu1;
      }

      document.getElementById("hamleSirasi").innerText = "Sıra:" + sira;
    }

  })
})

function kazanmaKontrolu(row, col) {
  let harf = skorTablosu[row][col];
  const yonler = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1]
  ];

  if (harf === "O") {
    yonler.forEach(([dx, dy]) => {
      let row1 = row + dx;
      let col1 = col + dy;
      let row2 = row - dx;
      let col2 = col - dy;

      if (row1 >= 0 && row1 < 3 && col1 >= 0 && col1 < 3 &&
        row2 >= 0 && row2 < 3 && col2 >= 0 && col2 < 3) {

        if (skorTablosu[row1][col1] === "S" &&
          skorTablosu[row2][col2] === "S"
        ) {
          puanArtir();
          document.getElementById("hamleSirasi").innerText = "Sıra: " + sira;
        }
      }
    })
  } else if (harf === "S") {
    yonler.forEach(([dx, dy]) => {
      let row1 = row + dx;
      let col1 = col + dy;
      let row2 = row + 2 * dx;
      let col2 = col + 2 * dy;

      if (row2 >= 0 && row < 3 && col2 >= 0 && col2 < 3 && row1 >= 0 && row1 < 3 &&
        col1 >= 0 && col1 < 3
      ) {
        if (skorTablosu[row1][col1] === "O" &&
          skorTablosu[row2][col2] === "S"
        ) {
          puanArtir();
          document.getElementById("hamleSirasi").innerText = "Sıra: " + sira;
        }
      }
    })
  }

}

document.getElementById("yenidenOyna").addEventListener("click", () => {

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      skorTablosu[i][j] = "";
      butonlar[i * 3 + j].innerText = "";
    }
  }
  skor1 = 0;
  skor2 = 0;

  localStorage.setItem("puan1", 0);
  localStorage.setItem("puan2", 0);

  document.getElementById("puan1").innerText = "Skor1: 0";
  document.getElementById("puan2").innerText = "Skor2: 0";

  sira = oyuncu1;
  oyunBittiMi = false;
  document.getElementById("hamleSirasi").innerText = "Sıra:" + sira;
})

function puanArtir() {
  if (sira === oyuncu1) {
    skor1++;
  } else {
    skor2++;
  }

  localStorage.setItem("puan1", skor1);
  localStorage.setItem("puan2", skor2);

  document.getElementById("puan1").innerText = "Skor1: " + skor1;
  document.getElementById("puan2").innerText = "Skor2: " + skor2;
}

function oyunBittiKontrol() {
  if ([].concat(...skorTablosu).every(c => c !== "")) {
    if (skor1 > skor2) alert("S kazandı!");
    else if (skor2 > skor1) alert("O kazandı!");
    else alert("Berabere!");
  }
}