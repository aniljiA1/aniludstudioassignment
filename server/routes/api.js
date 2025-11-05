const express = require('express');
const router = express.Router();
const axios = require('axios');
const Search = require('../models/Search');

function ensureAuth(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

// POST /api/search { term }
router.post('/search', ensureAuth, async (req, res) => {
  const { term } = req.body;
  if (!term) return res.status(400).json({ error: 'term required' });

  try {
    // store search
    await Search.create({ userId: req.user._id, term, timestamp: new Date() });

    // call Unsplash
    const per_page = 40; // fetch more for multi-select
    const r = await axios.get('https://api.unsplash.com/search/photos', {
      params: { query: term, per_page },
      headers: { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` }
    });

    const results = r.data.results.map(img => ({
      id: img.id,
      thumb: img.urls.small,
      full: img.urls.full,
      alt: img.alt_description || img.description || term
    }));

    res.json({ ok: true, term, count: results.length, results });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: 'search failed' });
  }
});

// GET /api/top-searches - top 5 terms across all users
router.get('/top-searches', ensureAuth, async (req, res) => {
  try {
    const agg = await Search.aggregate([
      { $group: { _id: '$term', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);
    res.json({ ok: true, top: agg.map(a => ({ term: a._id, count: a.count })) });
  } catch (err) { res.status(500).json({ error: 'failed' }); }
});

// GET /api/history - user's own searches
router.get('/history', ensureAuth, async (req, res) => {
  try {
    const h = await Search.find({ userId: req.user._id }).sort({ timestamp: -1 }).limit(100).lean();
    res.json({ ok: true, history: h });
  } catch (err) { res.status(500).json({ error: 'failed' }); }
});

module.exports = router;
