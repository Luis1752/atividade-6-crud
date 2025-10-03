const pool = require('./config');

const UserModel = {
  async findAll() {
    const result = await pool.query('SELECT * FROM users');
    return result.rows;
  },

  async create(user) {
    const result = await pool.query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
      [user.name, user.email]
    );
    return result.rows[0];
  },

  async update(id, user) {
    const result = await pool.query(
      'UPDATE users SET name=$1, email=$2 WHERE id=$3 RETURNING *',
      [user.name, user.email, id]
    );
    return result.rows[0];
  },

  async delete(id) {
    await pool.query('DELETE FROM users WHERE id=$1', [id]);
    return { message: 'Usuário deletado com sucesso' };
  },
};

module.exports = UserModel;
