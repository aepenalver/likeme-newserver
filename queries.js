const pool = require('./database/db');

const getAll = async () => {
  try {
    const query = 'SELECT * FROM posts ORDER BY id ASC';
    const { rows } = await pool.query(query);
    return rows;
  } catch (error) {
    throw error;
  }
};

const create = async (post) => {
  if (!post.titulo || !post.img || !post.descripcion) {
    const error = new Error('Todos los campos son obligatorios');
    error.code = '400';
    throw error;
  }

  try {
    const query =
      'INSERT INTO posts (titulo, img, descripcion) VALUES ($1, $2, $3) RETURNING *';
    const values = [post.titulo, post.img, post.descripcion];
    const { rows } = await pool.query(query, values);
    return rows[0];
  } catch (error) {
    throw error;
  }
};

const updatePost = async (id) => {
  try {
    const query = `UPDATE posts SET likes = COALESCE(likes, 0) +1 WHERE id = $1 RETURNING *`;
    const { rows } = await pool.query(query, [id]);
    if (rows.length === 0) {
      const error = new Error('Post no encontrado');
      error.code = '404';
      throw error;
    }
    return rows[0];
  } catch (error) {
    throw error;
  }
};

const deletePost = async (id) => {
  try {
    const query = 'DELETE FROM posts WHERE id = $1';
    const { rowCount } = await pool.query(query, [id]);
    if (rowCount === 0) {
      const error = new Error(`Post ${id} no encontrado`);
      error.code = '404';
      throw error;
    }
  } catch (error) {
    throw error;
  }
};

module.exports = { getAll, create, updatePost, deletePost };
