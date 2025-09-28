const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 80; // bisa ganti kalau perlu

app.use(bodyParser.json());

// ====== DATA SEDERHANA (sebagai database sementara) ======
let users = [
  { id: 1, nama: "Yuni", kelas: "D4 Elektronika" },
  { id: 2, nama: "Nini", kelas: "Informatika" }
];

// ====== GET (ambil semua data) ======
app.get('/dummy-get', (req, res) => {
  res.json({
    message: "Ini adalah GET API",
    data: users
  });
});

// ====== POST (tambah data baru) ======
app.post('/dummy-post', (req, res) => {
  const data = req.body;
  const newId = users.length ? users[users.length - 1].id + 1 : 1;
  const newUser = { id: newId, ...data };

  users.push(newUser);

  res.json({
    message: "Data baru berhasil ditambahkan",
    data: newUser
  });
});

// ====== PUT (update data berdasarkan id) ======
app.put('/dummy-put/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const data = req.body;
  let updatedUser = null;

  users = users.map(user => {
    if (user.id === id) {
      updatedUser = { ...user, ...data };
      return updatedUser;
    }
    return user;
  });

  if (updatedUser) {
    res.json({
      message: `Data dengan id ${id} berhasil diupdate`,
      data: updatedUser
    });
  } else {
    res.status(404).json({ message: `Data dengan id ${id} tidak ditemukan` });
  }
});

// ====== DELETE (hapus data berdasarkan id) ======
app.delete('/dummy-delete/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const beforeLength = users.length;
  users = users.filter(user => user.id !== id);

  if (users.length < beforeLength) {
    res.json({
      message: `Data dengan id ${id} berhasil dihapus`,
      sisaData: users
    });
  } else {
    res.status(404).json({ message: `Data dengan id ${id} tidak ditemukan` });
  }
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});