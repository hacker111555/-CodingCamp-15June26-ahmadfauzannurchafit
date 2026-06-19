//header

function UpdateBoxHeader() {
  const sekarang = new Date();

  const jam = String(sekarang.getHours()).padStart(2, "0");
  const menit = String(sekarang.getMinutes()).padStart(2, "0");
  const detik = String(sekarang.getSeconds()).padStart(2, "0");

  document.getElementById("timer").innerText = `${jam}:${menit}:${detik}`;

  const opsiTanggal = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const teksTanggal = sekarang.toLocaleDateString("id-ID", opsiTanggal);

  document.getElementById("date").innerText = teksTanggal;

  const jamAngka = sekarang.getHours();
  let teksSalam = "Good Day";

  if (jamAngka >= 5 && jamAngka < 12) {
    teksSalam = "Good Morning";
  } else if (jamAngka >= 12 && jamAngka < 18) {
    teksSalam = "Good Afternoon";
  } else {
    teksSalam = "Good Evening";
  }

  // Hanya mengubah teks salamnya saja, tanpa menimpa elemen nama di HTML
  const greetingText = document.getElementById("greeting").firstChild;
  if (greetingText) {
    greetingText.textContent = `${teksSalam}, `;
  }
}

UpdateBoxHeader();
setInterval(UpdateBoxHeader, 1000);

const elemenNama = document.getElementById("username");
let namaTersimpan = localStorage.getItem("namaUser");

if (namaTersimpan) {
  elemenNama.innerText = namaTersimpan;
}

elemenNama.addEventListener("blur", () => {
  let namaBaru = elemenNama.innerText.trim();

  if (namaBaru === "") {
    namaBaru = "User";
    elemenNama.innerText = "User";
  }

  localStorage.setItem("namaUser", namaBaru);
});
//timer

let timerInterval = null; //timer awal sebelum tombol dipencet
let sisaWaktu = 25 * 60; //total waktu 25 menit

const minutesDisplay = document.getElementById("menit"); //ambil menit
const secondsDisplay = document.getElementById("detik"); //ambil detik
const btnStart = document.getElementById("start"); //hubungkan tombol start
const btnStop = document.getElementById("stop"); //hubungkan tombol stop
const btnReset = document.getElementById("reset"); //hubungkan tombol reset

function updateTimerDisplay() {
  const menit = Math.floor(sisaWaktu / 60);
  const detik = sisaWaktu % 60;

  if (minutesDisplay) minutesDisplay.innerText = String(menit).padStart(2, "0"); //padstart memastikan tetap 2 angka yg tampil
  if (secondsDisplay) secondsDisplay.innerText = String(detik).padStart(2, "0");
}

// Pastikan elemen ada sebelum menambahkan event listener
if (!minutesDisplay || !secondsDisplay || !btnStart || !btnStop || !btnReset) {
  console.error(
    "Timer elements not found. Pastikan ada elemen dengan id 'menit','detik','start','stop','reset' di HTML.",
  );
} else {
  // Tampilkan nilai awal
  updateTimerDisplay();

  //start
  btnStart.addEventListener("click", () => {
    if (timerInterval !== null) return; //biar pas double click aman

    timerInterval = setInterval(() => {
      if (sisaWaktu > 0) {
        sisaWaktu--; // Kurangi 1 detik
        updateTimerDisplay();
      } else {
        // Jika waktu habis (00:00)
        clearInterval(timerInterval);
        timerInterval = null;
        alert("selesai");
      }
    }, 1000); // Jalan setiap 1 detik
  });

  //stop
  btnStop.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null; // Reset interval agar bisa di-start lagi nanti
  });

  //reset
  btnReset.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    sisaWaktu = 25 * 60; // Kembalikan ke 25 menit semula
    updateTimerDisplay();
  });
}

function setTimerDuration(menitPilihan) {
  if (
    typeof menitPilihan !== "number" ||
    isNaN(menitPilihan) ||
    menitPilihan <= 0
  )
    return;
  clearInterval(timerInterval);
  timerInterval = null;
  sisaWaktu = Math.round(menitPilihan) * 60;
  updateTimerDisplay();
}

function setTimerDuration(menitPilihan) {
  clearInterval(timerInterval);
  timerInterval = null;
  sisaWaktu = menitPilihan * 60;
  updateTimerDisplay();
}
//task

const taskInput = document.getElementById("taskInput");
const btnAddTask = document.getElementById("addtask");
const taskList = document.getElementById("task-list");

// 2. Membuat tempat penyimpanan (Array) kosong di memori untuk menampung daftar tugas
let daftarTugas = [];

// 3. Fungsi utama untuk menggambar ulang (render) daftar tugas ke layar HTML
function gambarDaftarTugas() {
  taskList.innerHTML = ""; // Kosongkan isi HTML daftar lama terlebih dahulu agar tidak menumpuk dobel

  // Melakukan perulangan untuk menyisir setiap tugas yang ada di dalam Array
  daftarTugas.forEach((tugas, index) => {
    // Membuat elemen list <li> baru secara gaib di memori komputer
    const li = document.createElement("li");
    li.className = "task-item"; // Memberikan nama class agar otomatis terkena gaya CSS di atas

    // Mengisi elemen <li> dengan struktur Checkbox, Teks Tugas, dan Tombol Delete
    // Kita selipkan variabel `index` untuk menandai bahwa ini adalah tugas nomor ke-berapa
    li.innerHTML = `
      <div class="task-content">
        <input type="checkbox" ${tugas.selesai ? "checked" : ""} onchange="toggleSelesai(${index})">
        <span>${tugas.teks}</span>
      </div>
      <button class="btn-delete" onclick="hapusTugas(${index})">Delete</button>
    `;

    // Memasukkan elemen <li> yang sudah jadi tersebut ke dalam wadah utama <ul> di HTML
    taskList.appendChild(li);
  });
}

// 4. Membuat logika saat tombol 'Add' diklik oleh pengguna
btnAddTask.addEventListener("click", () => {
  const teksBaru = taskInput.value.trim();

  if (teksBaru === "") {
    alert("Tulis tugasnya dulu ya!");
    return;
  }

  const isDuplicate = daftarTugas.some(
    (tugas) => tugas.teks.toLowerCase() === teksBaru.toLowerCase(),
  );
  if (isDuplicate) {
    alert("Tugas ini sudah ada di daftar!");
    return;
  }

  daftarTugas.push({
    teks: teksBaru,
    selesai: false,
  });

  taskInput.value = "";
  gambarDaftarTugas();
});
// 5. Fungsi untuk Menghapus Tugas (Dipanggil otomatis saat tombol Delete diklik)
function hapusTugas(posisiAngka) {
  daftarTugas.splice(posisiAngka, 1); // Membuang 1 data di dalam array berdasarkan posisi nomor indeksnya
  gambarDaftarTugas(); // Memperbarui tampilan layar setelah datanya berkurang
}

// 6. Fungsi untuk Mengubah Status Checkbox (Dipanggil saat kotak diceklis/dilepas)
function toggleSelesai(posisiAngka) {
  daftarTugas[posisiAngka].selesai = !daftarTugas[posisiAngka].selesai; // Membalikkan nilai true jadi false, atau sebaliknya
}

//link fav

const linkNameInput = document.getElementById("link-name");
const linkUrlInput = document.getElementById("link-url");
const btnAddLink = document.getElementById("btn-add-link");
const linksContainer = document.getElementById("links-container");

// 2. Array penyimpanan data link (Kita beri isi awal sebagai contoh seperti di gambarmu)
let daftarLinks = [
  { nama: "Google", url: "https://google.com" },
  { nama: "Gmail", url: "https://gmail.com" },
  { nama: "Calendar", url: "https://calendar.google.com" },
];

// 3. Fungsi untuk menggambar tombol pintasan ke layar HTML
function gambarQuickLinks() {
  linksContainer.innerHTML = ""; // Kosongkan wadah lama agar tidak duplikat

  // Lakukan perulangan untuk setiap data link di dalam Array
  daftarLinks.forEach((link, index) => {
    // Buat elemen anchor <a> secara gaib
    const a = document.createElement("a");
    a.href = link.url;
    a.target = "_blank"; // Membuka link di tab baru saat diklik
    a.className = "link-badge"; // Pasang class CSS

    // Isi tombol pintasan dengan teks nama web dan tombol silang (x)
    // event.preventDefault() digunakan agar saat tanda (x) diklik, dia tidak malah membuka link-nya
    a.innerHTML = `
      <span>${link.nama}</span>
      <button class="btn-remove-link" onclick="event.preventDefault(); hapusLink(${index})">×</button>
    `;

    // Masukkan tombol <a> yang sudah jadi ke dalam wadah utama di HTML
    linksContainer.appendChild(a);
  });
}

// 4. Logika saat tombol 'Add Link' diklik
btnAddLink.addEventListener("click", () => {
  const namaBaru = linkNameInput.value.trim();
  let urlBaru = linkUrlInput.value.trim();

  // Validasi jika inputan masih ada yang kosong
  if (namaBaru === "" || urlBaru === "") {
    alert("Isi nama link dan URL-nya dulu ya!");
    return;
  }

  // Pengaman otomatis: Jika user lupa mengetik 'http://' atau 'https://', kita tambahkan otomatis
  if (!urlBaru.startsWith("http://") && !urlBaru.startsWith("https://")) {
    urlBaru = "https://" + urlBaru;
  }

  // Masukkan objek link baru ke dalam Array
  daftarLinks.push({ nama: namaBaru, url: urlBaru });

  // Bersihkan kembali kolom ketikan input
  linkNameInput.value = "";
  linkUrlInput.value = "";

  gambarQuickLinks(); // Gambar ulang tampilan agar tombol baru muncul
});

// 5. Fungsi untuk menghapus link saat tombol silang (x) diklik
function hapusLink(posisiAngka) {
  daftarLinks.splice(posisiAngka, 1); // Buang 1 data dari array sesuai urutan angkanya
  gambarQuickLinks(); // Gambar ulang tampilan layar setelah data berkurang
}

// 6. Jalankan fungsi ini sekali di awal agar data contoh (Google, Gmail, Calendar) langsung muncul saat web dibuka
gambarQuickLinks();
