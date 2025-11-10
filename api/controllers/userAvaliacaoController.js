const db = require('../config/db');
const jwt = require('jsonwebtoken');

// Listar avaliações de um local específico
exports.getAvaliacoesByLocalId = async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await db.execute(`
      SELECT
        a.id_avaliacao, a.nota, a.comentario, a.data_avaliacao, u.nome AS usuario_nome
      FROM Avaliacoes AS a
      JOIN Usuarios AS u ON a.id_usuario = u.id_usuario
      WHERE a.id_local = ?
      ORDER BY a.data_avaliacao DESC
    `, [id]);
    res.json(rows);
  } catch (error) {
    console.error('Erro ao buscar avaliações do local:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
};

// Adicionar uma nova avaliação
exports.addAvaliacao = async (req, res) => {
  const { id_local, nota, comentario } = req.body;
  const id_usuario = req.user.id; // ID do usuário vem do token JWT

  // Verificar se o usuário já avaliou este local
  try {
    const [existing] = await db.execute(
      'SELECT id_avaliacao FROM Avaliacoes WHERE id_usuario = ? AND id_local = ?',
      [id_usuario, id_local]
    );

    if (existing.length > 0) {
      return res.status(409).json({ message: 'Você já avaliou este local.' });
    }

    const [result] = await db.execute(
      'INSERT INTO Avaliacoes (nota, comentario, id_local, id_usuario) VALUES (?, ?, ?, ?)',
      [nota, comentario, id_local, id_usuario]
    );

    res.status(201).json({ message: 'Avaliação adicionada com sucesso!', id: result.insertId });

  } catch (error) {
    console.error('Erro ao adicionar avaliação:', error);
    res.status(500).json({ message: 'Erro ao adicionar avaliação.' });
  }
};

// Deletar a própria avaliação
exports.deleteAvaliacao = async (req, res) => {
  const { id } = req.params;
  const id_usuario = req.user.id; // ID do usuário do token

  try {
    // Apenas o proprietário do comentário pode deletá-lo
    const [result] = await db.execute(
      'DELETE FROM Avaliacoes WHERE id_avaliacao = ? AND id_usuario = ?',
      [id, id_usuario]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Avaliação não encontrada ou você não tem permissão para deletá-la.' });
    }

    res.json({ message: 'Avaliação deletada com sucesso!' });
  } catch (error) {
    console.error('Erro ao deletar avaliação:', error);
    res.status(500).json({ message: 'Erro ao deletar avaliação.' });
  }
};