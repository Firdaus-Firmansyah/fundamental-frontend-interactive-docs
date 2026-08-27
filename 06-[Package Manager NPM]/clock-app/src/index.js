// Karena kita menggunakan jquery dan moment via <script> tag di HTML,
// objek global $ dan moment sudah tersedia secara otomatis.

$(document).ready(function() {
  function updateClock() {
    // Mengambil waktu saat ini dengan Moment.js
    const now = moment();
    
    // Format Waktu: HH:mm:ss (24 jam)
    const timeString = now.format('HH:mm:ss');
    
    // Format Tanggal: Hari, Tanggal Bulan Tahun
    // Kita atur locale ke Bahasa Indonesia
    now.locale('id'); 
    const dateString = now.format('dddd, D MMMM YYYY');
    
    // Update elemen DOM menggunakan jQuery
    $('#clockDisplay').text(timeString);
    $('#dateDisplay').text(dateString);
  }

  // Jalankan fungsi updateClock setiap 1 detik (1000 milidetik)
  setInterval(updateClock, 1000);

  // Panggil sekali agar tidak ada delay 1 detik saat awal load
  updateClock();
});
