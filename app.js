// app.js
require('dotenv').config();
const express = require('express');
const axios = require('axios');

const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');

// Rute utama (Menangani tampilan awal dan hasil pencarian)
app.get('/', async (req, res) => {
    // Mengambil keyword dari URL (misal: /?keyword=batman)
    const keyword = req.query.keyword; 
    const apiKey = process.env.OMDB_API_KEY;

    // Jika pengguna belum melakukan pencarian, render halaman kosong
    if (!keyword) {
        return res.render('index', { movies: null, error: null, keyword: '' });
    }

    try {
        const apiUrl = `http://www.omdbapi.com/?s=${keyword}&apikey=${apiKey}`;
        const response = await axios.get(apiUrl);

        // OMDb mengembalikan { Response: "True", Search: [...] } jika berhasil
        // atau { Response: "False", Error: "..." } jika gagal/tidak ditemukan
        if (response.data.Response === "True") {
            res.render('index', { 
                movies: response.data.Search, 
                error: null, 
                keyword: keyword 
            });
        } else {
            res.render('index', { 
                movies: null, 
                error: response.data.Error, 
                keyword: keyword 
            });
        }

    } catch (error) {
        console.error("Error memanggil OMDb API:", error.message);
        res.render('index', { 
            movies: null, 
            error: "Terjadi kesalahan pada server saat mengambil data.", 
            keyword: keyword 
        });
    }
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});