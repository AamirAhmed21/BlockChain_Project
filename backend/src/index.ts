import express from 'express';
import cors from 'cors';

// express = web server framework
// cors = allows frontend (different port/domain) to call this backend
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.get('/health', (req, res) => {
  res.send({ok: true, service: 'backend'});
});

app.post('/notes/publish', (req, res) => {
  const { noteId = "note-1", title = "Demo Note" } = req.body || {};
  // Handle note publishing logic here
  res.status(201).json({ 
    noteId,
    title,
    message: 'Note published successfully',
    versionId: 'v1',
    contentHash: "0xdemo-hash",
    txHash: "0xdemo-tx",
    publishedAt: new Date().toISOString()
  });
});
app.get('/notes/:id/history', (req, res) => {
  const { id } = req.params;
  // Handle note history logic here
  res.json([
    {
      noteId: id,
      versionId: "v1",
      cid: "bafy-v1",
      contentHash: "0xhash1",
      publishedAt: "2026-03-26T10:00:00Z"
    },
    {
      noteId: id,
      versionId: "v2",
      cid: "bafy-v2",
      contentHash: "0xhash2",
      publishedAt: "2026-03-26T12:00:00Z"
    }
  ]);
});
app.get('/notes/:id/latest', (req, res) => {
  const { id } = req.params;
  // Handle latest note logic here
  res.json({
    noteId: id,
    versionId: "v2",
    cid: "bafy-v2",
    contentHash: "0xhash2",
    publishedAt: "2026-03-26T12:00:00Z"
  });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});