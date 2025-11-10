const db = require('../config/db');

// Listar todos os locais
exports.getLocais = async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT
        l.id_local, l.nome, l.telefone, l.descricao, l.latitude, l.longitude, l.funcionamento,
        e.rua, e.numero, e.bairro, e.cidade, e.estado, e.pais, e.cep, e.complemento
      FROM Locais AS l
      JOIN Enderecos AS e ON l.id_local = e.id_local
      WHERE l.ativo = 1
    `);
    res.json(rows);
  } catch (error) {
    console.error('Erro ao buscar locais:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
};

// Obter detalhes de um local específico
exports.getLocalById = async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await db.execute(`
      SELECT
        l.id_local, l.nome, l.telefone, l.descricao, l.latitude, l.longitude, l.funcionamento,
        e.rua, e.numero, e.bairro, e.cidade, e.estado, e.pais, e.cep, e.complemento
      FROM Locais AS l
      JOIN Enderecos AS e ON l.id_local = e.id_local
      WHERE l.id_local = ? AND l.ativo = 1
    `, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Local não encontrado.' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Erro ao buscar local:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
};