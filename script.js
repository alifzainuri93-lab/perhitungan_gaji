function hitungGaji() {
    // Ambil nilai dari input HTML
    const jumlahHariWeekday = document.getElementById('weekdayInput').value;
    const jumlahHariWeekend = document.getElementById('weekendInput').value;

    // Definisikan tarif gaji
    const gajiWeekday = 140000;
    const gajiWeekend = 160000;

    // Lakukan perhitungan
    const totalGajiWeekday = jumlahHariWeekday * gajiWeekday;
    const totalGajiWeekend = jumlahHariWeekend * gajiWeekend;
    const totalGajiKeseluruhan = totalGajiWeekday + totalGajiWeekend;

    // Tampilkan hasil
    const hasilElement = document.getElementById('hasilGaji');
    hasilElement.innerHTML = `
        <p>Total Gaji Weekday: Rp ${totalGajiWeekday.toLocaleString('id-ID')}</p>
        <p>Total Gaji Weekend: Rp ${totalGajiWeekend.toLocaleString('id-ID')}</p>
        <hr>
        <p><strong>Total Gaji Keseluruhan: Rp ${totalGajiKeseluruhan.toLocaleString('id-ID')}</strong></p>
    `;
}