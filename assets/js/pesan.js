
// ==================================
// DATA PRODUK
// ==================================

const PRODUK = [
    {
        id: "isi-antar",
        nama: "Isi Ulang Galon 19L",
        harga: 5000
    },
    {
        id: "isi-bawa",
        nama: "Isi Ulang Galon 19L",
        harga: 4000
    },
    {
        id: "baru",
        nama: "Galon Baru + Isi Ulang",
        harga: 10000
    }
];

const NOMOR_WA = "6282244423664";

function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// ==================================
// AMBIL DATA PESANAN
// ==================================

let jumlahProduk = {};

try {
    jumlahProduk = JSON.parse(
        localStorage.getItem("pesananAlmira")
    ) || {};
} catch (error) {
    jumlahProduk = {};
}

// ==================================
// AMBIL ELEMEN HTML
// ==================================

const sum = document.getElementById("sum");
const total = document.getElementById("total");
const mode = document.getElementById("mode");
const alamatBox = document.getElementById("alamatBox");
const tombolKirim = document.getElementById("kirim");

// ==================================
// HITUNG TOTAL PESANAN
// ==================================

function hitung() {

    let subtotal = 0;
    let daftarPesanan = [];

    PRODUK.forEach(function (produk) {

        const jumlah = Number(jumlahProduk[produk.id]) || 0;

        if (jumlah > 0) {

            const hargaProduk = jumlah * produk.harga;

            subtotal += hargaProduk;

            daftarPesanan.push({
                nama: produk.nama,
                jumlah: jumlah,
                harga: hargaProduk
            });

        }

    });

    // Tampilkan ringkasan
    if (daftarPesanan.length > 0) {

        sum.innerHTML = "";

        daftarPesanan.forEach(function (item) {

            const baris = document.createElement("div");

            baris.textContent =
                item.jumlah + " × " + item.nama +
                " = " + formatRupiah(item.harga);

            sum.appendChild(baris);

        });

    } else {

        sum.textContent = "Belum ada produk dipilih.";

    }

    total.textContent = formatRupiah(subtotal);

    // Tampilkan alamat jika memilih antar
    alamatBox.style.display =
        mode.value === "antar" ? "block" : "none";

    return {
        subtotal: subtotal,
        daftarPesanan: daftarPesanan
    };

}

// ==================================
// PERUBAHAN METODE PENGAMBILAN
// ==================================

mode.addEventListener("change", hitung);

// ==================================
// KIRIM PESANAN KE WHATSAPP
// ==================================

tombolKirim.addEventListener("click", function () {

    const hasil = hitung();

    const nama = document.getElementById("nama").value.trim();
    const hp = document.getElementById("hp").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const bayar = document.getElementById("bayar").value;
    const error = document.getElementById("err");

    let pesanError = "";

    if (hasil.daftarPesanan.length === 0) {
        pesanError = "Pilih minimal satu produk terlebih dahulu.";
    } else if (!nama) {
        pesanError = "Nama wajib diisi.";
    } else if (!/^[0-9+\s-]{9,15}$/.test(hp)) {
        pesanError = "Nomor HP tidak valid.";
    } else if (mode.value === "antar" && !alamat) {
        pesanError = "Alamat wajib diisi untuk pengantaran.";
    }

    error.style.display = pesanError ? "block" : "none";
    error.textContent = pesanError;

    if (pesanError) return;

    const daftar = hasil.daftarPesanan.map(function (item) {
        return item.jumlah + " × " + item.nama +
            " = " + formatRupiah(item.harga);
    });

    const pesan =
        "Halo Depo Air Minum Almira, saya ingin memesan:\n\n" +
        daftar.join("\n") +
        "\n\nTotal: " + formatRupiah(hasil.subtotal) +
        "\nNama: " + nama +
        "\nHP: " + hp +
        "\nPengambilan: " +
        (mode.value === "antar"
            ? "Diantar\nAlamat: " + alamat
            : "Ambil sendiri") +
        "\nPembayaran: " + bayar;

    const url =
        "https://wa.me/" + NOMOR_WA +
        "?text=" + encodeURIComponent(pesan);

    window.open(url, "_blank");

});

// ==================================
// TAMPILKAN DATA SAAT HALAMAN DIBUKA
// ==================================

hitung();
