const db = require('../config/db');

// Listar todas as avaliações
exports.getAvaliacoes = async (req, res) => {
  try {
    // Consulta para listar avaliações com dados do local e do usuário
    const [rows] = await db.execute(`
      SELECT
        a.id_avaliacao, a.nota, a.comentario, a.data_avaliacao,
        l.nome AS local_nome,
        u.nome AS usuario_nome
      FROM Avaliacoes AS a
      JOIN Locais AS l ON a.id_local = l.id_local
      JOIN Usuarios AS u ON a.id_usuario = u.id_usuario
      ORDER BY a.data_avaliacao DESC
    `);
    res.json(rows);
  } catch (error) {
    console.error('Erro ao buscar avaliações:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
};

// Deletar uma avaliação
exports.deleteAvaliacao = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.execute('DELETE FROM Avaliacoes WHERE id_avaliacao = ?', [id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Avaliação não encontrada.' });
    }
    
    res.json({ message: 'Avaliação deletada com sucesso!' });
  } catch (error) {
    console.error('Erro ao deletar avaliação:', error);
    res.status(500).json({ message: 'Erro ao deletar avaliação.' });
  }
};