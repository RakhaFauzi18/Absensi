let data = JSON.parse(localStorage.getItem("absensi")) || [];

function renderTable() {
    const table = document.getElementById("dataAbsensi");
    table.innerHTML = "";

    data.forEach((item, index) => {

        let classKeterangan = "";

        if (item.keterangan === "Hadir") {
            classKeterangan = "hadir";
        } else if (item.keterangan === "Izin") {
            classKeterangan = "izin";
        } else if (item.keterangan === "Sakit") {
            classKeterangan = "sakit";
        } else if (item.keterangan === "Alfa") {
            classKeterangan = "alfa";
        }

        table.innerHTML += `
            <tr>
                <td>${item.nama}</td>
                <td class="${classKeterangan}">${item.keterangan}</td>
                <td>${item.waktu}</td>
                <td>
                    <button class="btn-delete" onclick="hapusAbsensi(${index})">Hapus</button>
                </td>
            </tr>
        `;
    });

    localStorage.setItem("absensi", JSON.stringify(data));
}

function tambahAbsensi() {
    const nama = document.getElementById("nama").value;
    const keterangan = document.getElementById("keterangan").value;

    if (nama === "" || keterangan === "") {
        alert("Semua field harus diisi!");
        return;
    }

    const waktu = new Date().toLocaleString();

    data.push({ nama, keterangan, waktu });

    document.getElementById("nama").value = "";
    document.getElementById("keterangan").value = "";

    renderTable();
}

function hapusAbsensi(index) {
    if (confirm("Yakin ingin menghapus data ini?")) {
        data.splice(index, 1);
        renderTable();
    }
}

renderTable();
