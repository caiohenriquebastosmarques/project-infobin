const db = require('../config/db');
const bcrypt = require('bcryptjs');

// Listar todos os usuários
exports.getUsers = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT id_usuario, nome, email, ativo FROM Usuarios');
    res.json(rows);
  } catch (error) {
    console.error('Erro ao buscar usuários:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
};

// Adicionar um novo usuário
exports.addUser = async (req, res) => {
  const { nome, email, senha } = req.body;

  try {
    // Criptografar a senha antes de salvar no banco
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(senha, salt);

    const [result] = await db.execute(
      'INSERT INTO Usuarios (nome, email, senha) VALUES (?, ?, ?)',
      [nome, email, hashedPassword]
    );

    res.status(201).json({ message: 'Usuário adicionado com sucesso!', id: result.insertId });

  } catch (error) {
    console.error('Erro ao adicionar usuário:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'E-mail já cadastrado.' });
    }
    res.status(500).json({ message: 'Erro ao adicionar usuário.' });
  }
};

// Editar um usuário
exports.editUser = async (req, res) => {
  const { id } = req.params;
  const { nome, email, senha, ativo } = req.body;

  try {
    let updateFields = 'nome = ?, email = ?, ativo = ?';
    let updateValues = [nome, email, ativo, id];

    // Se uma nova senha for fornecida, criptografa e a inclui na atualização
    if (senha) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(senha, salt);
      updateFields = 'nome = ?, email = ?, senha = ?, ativo = ?';
      updateValues = [nome, email, hashedPassword, ativo, id];
    }
    
    const [result] = await db.execute(
      `UPDATE Usuarios SET ${updateFields} WHERE id_usuario = ?`,
      updateValues
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    res.json({ message: 'Usuário atualizado com sucesso!' });

  } catch (error) {
    console.error('Erro ao editar usuário:', error);
    res.status(500).json({ message: 'Erro ao editar usuário.' });
  }
};

// Deletar um usuário
exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.execute('DELETE FROM Usuarios WHERE id_usuario = ?', [id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    res.json({ message: 'Usuário deletado com sucesso!' });

  } catch (error) {
    console.error('Erro ao deletar usuário:', error);
    res.status(500).json({ message: 'Erro ao deletar usuário.' });
  }
};