// DATA PRODUK ALMIRA
const PRODUK = [
    {
        id: "isi-antar",
        nama: "Isi Ulang Galon 19L",
        harga: 5000,
        deskripsi: "Diantar langsung ke rumah"
    },
    {
        id: "isi-bawa",
        nama: "Isi Ulang Galon 19L",
        harga: 4000,
        deskripsi: "Bawa galon sendiri ke depo"
    },
    {
        id: "baru",
        nama: "Galon Baru + Isi Ulang",
        harga: 10000,
        deskripsi: "Galon baru beserta isi ulang"
    }
];

// FORMAT RUPIAH

function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// SIMPAN JUMLAH PRODUK
let jumlahProduk = {};

try {
    jumlahProduk = JSON.parse(
        localStorage.getItem("pesananAlmira")
    ) || {};
} catch (error) {
    jumlahProduk = {};
}

PRODUK.forEach(function (produk) {
    jumlahProduk[produk.id] =
        Number(jumlahProduk[produk.id]) || 0;
});

// TAMPILKAN KARTU PRODUK
const containerProduk = document.getElementById("products");

if (containerProduk) {

    PRODUK.forEach(function (produk) {

        const kartu = document.createElement("div");
        kartu.className = "card";

        kartu.innerHTML = `
            <div class="product-info">
                <h3>${produk.nama}</h3>
                <p>${produk.deskripsi}</p>
                <div class="price">
                    ${formatRupiah(produk.harga)}
                </div>
            </div>

            <div class="qty">
                <button type="button"
                    data-id="${produk.id}"
                    data-action="kurang">−</button>

                <span id="jumlah-${produk.id}">0</span>

                <button type="button"
                    data-id="${produk.id}"
                    data-action="tambah">+</button>
            </div>
        `;

        containerProduk.appendChild(kartu);
        document.getElementById("jumlah-" + produk.id).textContent =
            jumlahProduk[produk.id];
    });

    // TOMBOL TAMBAH DAN KURANG
    containerProduk.addEventListener("click", function (event) {

        const tombol = event.target.closest("button");

        if (!tombol) return;

        const id = tombol.dataset.id;
        const aksi = tombol.dataset.action;

        if (aksi === "tambah") {
            jumlahProduk[id]++;
        }

        if (aksi === "kurang") {
            jumlahProduk[id] = Math.max(0, jumlahProduk[id] - 1);
        }

        document.getElementById("jumlah-" + id).textContent =
            jumlahProduk[id];

        // Simpan pilihan ke browser
        localStorage.setItem(
            "pesananAlmira",
            JSON.stringify(jumlahProduk)
        );

    });

}
