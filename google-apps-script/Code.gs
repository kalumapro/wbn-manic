/**
 * Google Apps Script untuk menerima data pendaftaran Webinar MAN IC 2027
 * dari Landing Page (titako.web.id/wbn-manic) dan menyimpannya ke Google Sheets.
 *
 * Cara pasang:
 * 1. Buka Google Sheets baru -> Extensions -> Apps Script
 * 2. Hapus kode default, paste seluruh script ini, lalu Save
 * 3. Klik Deploy -> New deployment -> Type: Web app
 * 4. Execute as: Me | Who has access: Anyone
 * 5. Copy URL Web App-nya, lalu paste ke variabel GOOGLE_SCRIPT_URL di wbn-manic/index.html
 */

const SHEET_NAME = 'Leads_MANIC';

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      const headers = [
        'Timestamp (WIB)',
        'No Tiket',
        'Nama Lengkap',
        'No WhatsApp',
        'Kelas',
        'Follow-up WA Manual (Admin)',
        'Status Konfirmasi'
      ];
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#064e3b').setFontColor('#ffffff');
      sheet.setFrozenRows(1);
    }

    const now = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');
    const ticket = String(data.ticket || '').trim();
    const nama = String(data.nama || '').trim();
    const waRaw = String(data.wa || '').trim();
    const kelas = String(data.kelas || '').trim();

    // Format nomor WA untuk link wa.me (628xxx)
    const waDigits = normalizeWaNumber(waRaw);

    // Pesan follow-up manual jika peserta lupa klik tombol WA di halaman Thanks
    const adminMsg =
      'Halo Bapak/Ibu ' + nama + ' 👋\n' +
      'Terima kasih sudah mendaftar Webinar Strategi Lolos MAN IC 2027.\n\n' +
      'Nomor Tiket Anda: *' + ticket + '*\n' +
      'Kami dari Tim Admin Lhia ingin mengonfirmasi jadwal webinar & mengirimkan Kode Prioritas Anda. Apakah nomor ini aktif untuk info webinar?';

    const waLink = waDigits
      ? 'https://wa.me/' + waDigits + '?text=' + encodeURIComponent(adminMsg)
      : '';

    const formulaFollowUp = waLink
      ? '=HYPERLINK("' + waLink + '"; "Kirim WA Manual")'
      : '-';

    // Simpan No WA dengan tanda petik agar angka 0 di depan tidak hilang di Sheets
    sheet.appendRow([
      now,
      ticket,
      nama,
      "'" + waRaw,
      kelas,
      formulaFollowUp,
      'Terdaftar'
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', ticket: ticket }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ready', service: 'MAN IC Webinar Leads' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function normalizeWaNumber(phone) {
  let digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) {
    digits = '62' + digits.slice(1);
  } else if (digits.startsWith('8')) {
    digits = '62' + digits;
  }
  return digits;
}
