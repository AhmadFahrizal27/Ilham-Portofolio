// File: api/comments.js
// Backend sederhana memanfaatkan memori global serverless untuk paket RAM-only

let globalComments = [
  { id: "1", name: "Sistem", text: "Selamat datang di live komentar! Silakan tinggalkan pesan Anda di sini.", date: new Date().toISOString() }
];

export default async function handler(req, res) {
  // Pengaturan CORS agar bisa diakses dari HP maupun Laptop
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 1. JIKA LAPTOP/HP MEMINTA DATA (GET)
  if (req.method === 'GET') {
    return res.status(200).json(globalComments);
  }

  // 2. JIKA LAPTOP/HP MENGIRIM KOMENTAR BARU (POST)
  if (req.method === 'POST') {
    try {
      const { name, text } = req.body;
      if (!name || !text) {
        return res.status(400).json({ error: 'Nama dan isi komentar tidak boleh kosong' });
      }

      const newComment = {
        id: Date.now().toString(),
        name: String(name).trim(),
        text: String(text).trim(),
        date: new Date().toISOString()
      };

      // Masukkan ke urutan paling atas
      globalComments.unshift(newComment);

      return res.status(200).json(newComment);
    } catch (error) {
      return res.status(500).json({ error: 'Gagal memproses komentar baru' });
    }
  }

  return res.status(405).json({ error: 'Metode tidak diizinkan' });
}
