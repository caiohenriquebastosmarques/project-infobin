const db = require('../config/db');

// Listar todos os locais
exports.getLocais = async (req, res) => {
  try {
    // A consulta usa um JOIN para pegar as informações do local e do endereço de uma vez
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

// Adicionar um novo local
exports.addLocal = async (req, res) => {
  const {
    nome, telefone, descricao, latitude, longitude, funcionamento,
    rua, numero, bairro, cidade, estado, pais, cep, complemento
  } = req.body;

  // Usa uma transação para garantir que ambas as inserções (Locais e Enderecos) funcionem ou falhem juntas.
  const connection = await db.getConnection();
  await connection.beginTransaction();

  try {
    // 1. Inserir o novo local na tabela Locais
    const [localResult] = await connection.execute(
      'INSERT INTO Locais (nome, telefone, descricao, latitude, longitude, funcionamento, id_administrador) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [nome, telefone, descricao, latitude, longitude, funcionamento, req.admin.id] // req.admin.id vem do token JWT
    );

    const id_local = localResult.insertId;

    // 2. Inserir o endereço na tabela Enderecos
    await connection.execute(
      'INSERT INTO Enderecos (id_local, rua, numero, bairro, cidade, estado, pais, cep, complemento) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [id_local, rua, numero, bairro, cidade, estado, pais, cep, complemento]
    );

    await connection.commit();
    res.status(201).json({ message: 'Local adicionado com sucesso!', id_local });

  } catch (error) {
    await connection.rollback(); // Desfaz as operações em caso de erro
    console.error('Erro ao adicionar local:', error);
    res.status(500).json({ message: 'Erro ao adicionar local.' });
  } finally {
    connection.release();
  }
};

// Editar um local
exports.editLocal = async (req, res) => {
  const { id } = req.params;
  const {
    nome, telefone, descricao, latitude, longitude, funcionamento,
    rua, numero, bairro, cidade, estado, pais, cep, complemento
  } = req.body;

  const connection = await db.getConnection();
  await connection.beginTransaction();

  try {
    // 1. Atualizar o local na tabela Locais
    await connection.execute(
      'UPDATE Locais SET nome = ?, telefone = ?, descricao = ?, latitude = ?, longitude = ?, funcionamento = ? WHERE id_local = ?',
      [nome, telefone, descricao, latitude, longitude, funcionamento, id]
    );

    // 2. Atualizar o endereço na tabela Enderecos
    await connection.execute(
      'UPDATE Enderecos SET rua = ?, numero = ?, bairro = ?, cidade = ?, estado = ?, pais = ?, cep = ?, complemento = ? WHERE id_local = ?',
      [rua, numero, bairro, cidade, estado, pais, cep, complemento, id]
    );

    await connection.commit();
    res.json({ message: 'Local atualizado com sucesso!' });
    
  } catch (error) {
    await connection.rollback();
    console.error('Erro ao editar local:', error);
    res.status(500).json({ message: 'Erro ao editar local.' });
  } finally {
    connection.release();
  }
};

// Deletar um local
exports.deleteLocal = async (req, res) => {
  const { id } = req.params;
  try {
    // Apenas a deleção da tabela Locais é necessária devido ao CASCADE na FK
    const [result] = await db.execute('DELETE FROM Locais WHERE id_local = ?', [id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Local não encontrado.' });
    }
    
    res.json({ message: 'Local deletado com sucesso!' });
  } catch (error) {
    console.error('Erro ao deletar local:', error);
    res.status(500).json({ message: 'Erro ao deletar local.' });
  }
};

exports.getLocalById = async (req, res) => {
    const { id } = req.params;
  
    try {
      const [rows] = await db.execute(`
        SELECT
          l.id_local, l.nome, l.telefone, l.descricao, l.latitude, l.longitude, l.funcionamento,
          e.rua, e.numero, e.bairro, e.cidade, e.estado, e.pais, e.cep, e.complemento
        FROM Locais AS l
        JOIN Enderecos AS e ON l.id_local = e.id_local
        WHERE l.id_local = ?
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