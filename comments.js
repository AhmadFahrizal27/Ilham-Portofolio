// File: api/comments.js

let globalComments = [
  { id: "1", name: "Sistem", text: "Selamat datang di live komentar! Silakan tinggalkan pesan Anda di sini.", date: new Date().toISOString() }
];

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 1. AMBIL KOMENTAR (GET)
  if (req.method === 'GET') {
    return res.status(200).json(globalComments);
  }

  // 2. TAMBAH KOMENTAR BARU (POST)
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

      globalComments.unshift(newComment);
      return res.status(200).json(newComment);
    } catch (error) {
      return res.status(500).json({ error: 'Gagal memproses komentar' });
    }
  }

  // 3. HAPUS KOMENTAR OLEH ADMIN (DELETE)
  if (req.method === 'DELETE') {
    try {
      const { id } = req.body;
      if (!id) {
        return res.status(400).json({ error: 'ID komentar wajib disertakan' });
      }

      // Filter dan buang komentar yang memiliki ID tersebut
      globalComments = globalComments.filter(comment => comment.id !== String(id));
      
      return res.status(200).json({ message: 'Komentar berhasil dihapus permanen' });
    } catch (error) {
      return res.status(500).json({ error: 'Gagal menghapus komentar' });
    }
  }

  return res.status(405).json({ error: 'Metode tidak diizinkan' });
}
// push paksa token database barupp
