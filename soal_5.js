// 1.  Ada Berapa Metode Untuk Membuat Function Pada Javascript? berikan contohnya

// Function Declaration
function menyapa(nama) {
  return "Halo" + nama;
}

console.log(menyapa(" alex")); 

function beli(buah){
    return "mau" + buah;
}
    console.log(beli(" apel + pisang"));

// Function Expression
let sapa = function(nama) {
  return "Halo " + nama;
};

console.log(sapa("Ana")); 

let mau = function(buah){
    return "mau" + buah;
}
    console.log(mau(" apel + pisang"));

// Arrow Function
let santri = (nama) => {
  return "Halo " + nama;
};

console.log(santri("Kiki")); 

let ras = (suku) => {
    return "aku" + suku;
}
    console.log(ras(" campuran Jawa dan Sunda"));

// Function Constructor
let salam = new Function("nama", "return 'Halo ' + nama;");
console.log(salam("Budi"));

let negara = new Function("nama", "return 'Halo ' + nama;");
console.log(negara("Indonesia"));

// Method dalam Object
let orang = {
  nama: "Zaki",
  sapa: function() {
    return "Halo, saya " + this.nama;
  }
};

console.log(orang.sapa()); 

let nilai = {
    hasil: "90",
    coba: function(){
        return "nilai saya " + this.hasil;
    }
}
console.log(nilai.coba());

// 2.Buat 5 Study case pada closure
function buatAkun(nama) {
  let saldo = 0; 

  return {
    setor: function(jumlah) {
      saldo += jumlah;
      return `${nama}, saldo Anda sekarang Rp${saldo}`;
    },
    lihatSaldo: function() {
      return `${nama}, saldo Anda Rp${saldo}`;
    }
  };
}

const akunAli = buatAkun("Ali");
console.log(akunAli.setor(50000));
console.log(akunAli.lihatSaldo());

function counter(mulai){
    let hitung = mulai;

    return function(){
        return hitung++;
    }
}
const counter1 = counter(1);
console.log(counter1());
console.log(counter1());
console.log(counter1());

function buatvolume() {
  let volume = 50;

  return {
    naik: function() {
      volume += 10;
      if (volume > 100) {
        volume = 100;
      }
      return "Volume: " + volume;
    },
    turun: function() {
      volume -= 10;
      if (volume < 0) {
        volume = 0;
      }
      return "Volume: " + volume;
    }
  };
}

const musik = buatvolume();
console.log(musik.naik()); 
console.log(musik.turun()); 
console.log(musik.turun()); 

function judol() {
  let jackpot = [0, 0, 0]; 

  return {
    dapet: function() {
      jackpot = [7, 7, 7]; 
      if (jackpot.join("") === "777") {
        return "GACOORRRRR ";
      }
      return "Belum hoki ";
    },
    zonk: function() {
      jackpot = [0, 0, 0];
      return "ZONK, coba lagi!";
    },
    lihat: function() {
      return jackpot; 
    }
  };
}

const mesin = judol();
console.log(mesin.lihat());  
console.log(mesin.dapet());
console.log(mesin.lihat());   
console.log(mesin.zonk());    
console.log(mesin.lihat());    

function hai(nama){
    return function(){
        return "Halo" + nama;
    }
}
let budi = hai(" Budi");
console.log(budi());
let ana = hai(" Ana");
console.log(ana());

// 3. Buat 5 eksekusi dengan pendekatan array/object

let buah = ["Apel", "Pisang", "Jeruk"];
console.log(buah[0]); 
console.log(buah[1]); 
console.log(buah.length)

let manusia = {
  nama: "Ali",
  usia: "20",
  hobi: "Coding"
};
console.log(manusia.nama);   
console.log(orang.usia); 

let china = ["mao", "xiaoming", "chao"]
console.log(china[0]);
console.log(china[1]);

let HP = {
    merk: "Iphone",
    kamera: "90mp",
    Spek: "Intel"
};
console.log(HP.merk);
console.log(HP.kamera);

const sungai = [
  { nama: "Nil", panjangKm: 6650, benua: "Afrika" },
  { nama: "Amazon", panjangKm: 6400, benua: "Amerika Selatan" },
  { nama: "Yangtze", panjangKm: 6300, benua: "Asia" },
  { nama: "Mississippi-Missouri", panjangKm: 6275, benua: "Amerika Utara" },
  { nama: "Yenisei", panjangKm: 5539, benua: "Asia" }
];
console.log("Daftar Sungai Terpanjang:");
sungai.forEach((s, i) => {
  console.log(`${i+1}. ${s.nama} - Panjang: ${s.panjangKm} km`);
});





    
    





