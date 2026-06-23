const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

// Menampilkan file statis dari folder public
app.use(express.static(path.join(__dirname, "public")));

// Route halaman utama
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Menjalankan server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});