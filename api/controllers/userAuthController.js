const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

// Registro de usuário
exports.registerUser = async (req, res) => {
  const { nome, email, senha } = req.body;

  try {
    // Verificar se o e-mail já existe
    const [existingUser] = await db.execute('SELECT email FROM Usuarios WHERE email = ?', [email]);
    if (existingUser.length > 0) {
      return res.status(409).json({ message: 'E-mail já cadastrado.' });
    }

    // Criptografar a senha
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(senha, salt);

    // Inserir novo usuário no banco de dados
    const [result] = await db.execute(
      'INSERT INTO Usuarios (nome, email, senha) VALUES (?, ?, ?)',
      [nome, email, hashedPassword]
    );

    // Gerar token de autenticação após o registro
    const payload = {
      id: result.insertId,
      tipo: 'usuario'
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({ message: 'Usuário registrado com sucesso!', token });

  } catch (error) {
    console.error('Erro no registro de usuário:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
};

// Login de usuário
exports.loginUser = async (req, res) => {
  const { email, senha } = req.body;

  try {
    // Buscar o usuário pelo e-mail
    const [rows] = await db.execute('SELECT * FROM Usuarios WHERE email = ?', [email]);
    const user = rows[0];

    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    // Comparar a senha
    const isMatch = await bcrypt.compare(senha, user.senha);
    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciais inválidas.' });
    }

    // Gerar token JWT para o usuário
    const payload = {
      id: user.id_usuario,
      nome: user.nome,
      tipo: 'usuario'
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({ token });

  } catch (error) {
    console.error('Erro no login do usuário:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
};


// Obter dados do perfil do usuário logado
exports.getProfile = async (req, res) => {
  const id_usuario = req.user.id; // ID do usuário vem do token

  try {
    const [rows] = await db.execute('SELECT nome, email, ativo FROM Usuarios WHERE id_usuario = ?', [id_usuario]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Erro ao buscar perfil:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
};

// Atualizar perfil do usuário
exports.updateProfile = async (req, res) => {
  const id_usuario = req.user.id;
  const { nome, email, senha } = req.body;

  try {
    let updateFields = 'nome = ?, email = ?';
    let updateValues = [nome, email, id_usuario];

    // Se uma nova senha for fornecida, criptografa e inclui na atualização
    if (senha) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(senha, salt);
      updateFields = 'nome = ?, email = ?, senha = ?';
      updateValues = [nome, email, hashedPassword, id_usuario];
    }

    const [result] = await db.execute(
      `UPDATE Usuarios SET ${updateFields} WHERE id_usuario = ?`,
      updateValues
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    res.json({ message: 'Perfil atualizado com sucesso!' });

  } catch (error) {
    console.error('Erro ao atualizar perfil:', error);
    res.status(500).json({ message: 'Erro ao atualizar perfil.' });
  }
};

// Deletar a própria conta
exports.deleteAccount = async (req, res) => {
  const id_usuario = req.user.id;

  try {
    const [result] = await db.execute('DELETE FROM Usuarios WHERE id_usuario = ?', [id_usuario]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    res.json({ message: 'Conta deletada com sucesso.' });
  } catch (error) {
    console.error('Erro ao deletar conta:', error);
    res.status(500).json({ message: 'Erro ao deletar conta.' });
  }
};