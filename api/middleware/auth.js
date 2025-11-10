const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.verifyToken = (req, res, next) => {
  // 1. Obter o token do cabeçalho da requisição
  const token = req.header('Authorization');

  // 2. Checar se o token existe
  if (!token) {
    return res.status(401).json({ message: 'Acesso negado. Token não fornecido.' });
  }

  try {
    // 3. Verificar o token
    // O token vem no formato "Bearer TOKEN", então precisamos extrair o token real.
    const tokenWithoutBearer = token.split(' ')[1];
    const decoded = jwt.verify(tokenWithoutBearer, process.env.JWT_SECRET);

    // 4. Anexar os dados do usuário decodificados à requisição
    req.admin = decoded;
    next(); // Passa para o próximo middleware/rota
  } catch (error) {
    console.error('Erro na verificação do token:', error);
    res.status(401).json({ message: 'Token inválido.' });
  }
};

// middleware/auth.js (adicionando verificação para usuário comum)
// ...
exports.verifyUserToken = (req, res, next) => {
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ message: 'Acesso negado. Token não fornecido.' });
    }

    try {
        const tokenWithoutBearer = token.split(' ')[1];
        const decoded = jwt.verify(tokenWithoutBearer, process.env.JWT_SECRET);
        
        // Adiciona os dados do usuário à requisição
        req.user = decoded; 
        next();
    } catch (error) {
        console.error('Erro na verificação do token de usuário:', error);
        res.status(401).json({ message: 'Token inválido.' });
    }
};