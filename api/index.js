const express = require('express');
const cors = require('cors');
const AnichinScraper = require('../dist/cjs/index.js').default;

const app = express();
app.use(cors());

// Inisialisasi tanpa limit delay (requestDelay: 0)
const scraper = new AnichinScraper({
  requestDelay: 0
});

// Endpoint utama
app.get('/', (req, res) => {
  res.json({ status: true, message: 'Anichin API Unlimited Ready!' });
});

// Halaman Home (Rilis terbaru & Populer)
app.get('/home', async (req, res) => {
  const page = Number(req.query.page) || 1;
  const data = await scraper.home(page);
  res.json(data);
});

// Pencarian Donghua (?q=judul)
app.get('/search', async (req, res) => {
  const q = req.query.q || '';
  const page = Number(req.query.page) || 1;
  const data = await scraper.search(q, page);
  res.json(data);
});

// Detail Series (/series/slug-donghua)
app.get('/series/:slug', async (req, res) => {
  const data = await scraper.series(req.params.slug);
  res.json(data);
});

// Link Nonton & Download (/watch/slug-donghua/1)
app.get('/watch/:slug/:ep', async (req, res) => {
  const data = await scraper.watch(req.params.slug, Number(req.params.ep));
  res.json(data);
});

module.exports = app;
