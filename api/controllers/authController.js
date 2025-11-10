const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

exports.loginAdmin = async (req, res) => {
  const { email, senha } = req.body;

  try {
    // 1. Buscar o administrador no banco de dados
    const [rows] = await db.execute('SELECT * FROM Administradores WHERE email = ?', [email]);
    const admin = rows[0];

    if (!admin) {
      return res.status(404).json({ message: 'Administrador não encontrado.' });
    }

    // 2. Comparar a senha fornecida com a senha do banco
    const isMatch = await bcrypt.compare(senha, admin.senha);

    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciais inválidas.' });
    }

    // 3. Gerar um token JWT
    const payload = {
      id: admin.id_administrador,
      nome: admin.nome,
      tipo: 'admin' // Identifica o tipo de usuário no token
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

    // 4. Enviar o token como resposta
    res.json({ token });

  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
};