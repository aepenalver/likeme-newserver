const express = require('express');
const cors = require('cors');
const pool = require('./database/db');
const { getAll, create, updatePost, deletePost } = require('./queries');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/posts', async (req, res) => {
  try {
    const posts = await getAll();
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los posts' });
  }
});

app.post('/posts', async (req, res) => {
  try {
    const { titulo, url: img, descripcion } = req.body;
    const post = await create({ titulo, img, descripcion });
    res.status(201).json(post);
  } catch (error) {
    const statusCode = error.code === '400' ? 400 : 500;
    res.status(statusCode).json({ error: error.message });
  }
});

app.put('/posts/like/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const postUpdated = await updatePost(id);
    res.status(200).json(postUpdated);
  } catch (error) {
    if (error.code === '404') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: 'Error al actualizar el post' });
  }
});

app.delete('/posts/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await deletePost(id);
    res.json({ message: `!Post ${id} eliminado con éxito!` });
  } catch (error) {
    if (error.code === '404') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: 'Error al eliminar el post' });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
