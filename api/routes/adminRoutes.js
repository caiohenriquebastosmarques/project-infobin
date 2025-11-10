const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/auth');
const localController = require('../controllers/localController');
const userController = require('../controllers/userController');
const avaliacaoController = require('../controllers/avaliacaoController'); // Importar o novo controlador

// Rota de login
router.post('/login', authController.loginAdmin);

// Todas as rotas abaixo estão protegidas
router.use(authMiddleware.verifyToken);

router.get('/dashboard', (req, res) => {
  res.json({ message: `Bem-vindo, ${req.admin.nome}! Você está no painel.` });
});

// Rotas para Gerenciamento de Locais
router.get('/locais', localController.getLocais);
router.get('/locais/:id', localController.getLocalById); // <--- Adicione esta linha
router.post('/locais', localController.addLocal);
router.put('/locais/:id', localController.editLocal);
router.delete('/locais/:id', localController.deleteLocal);

// Rotas para Gerenciamento de Usuários
router.get('/usuarios', userController.getUsers);
router.post('/usuarios', userController.addUser);
router.put('/usuarios/:id', userController.editUser);
router.delete('/usuarios/:id', userController.deleteUser);

// Rotas para Moderação de Avaliações
router.get('/avaliacoes', avaliacaoController.getAvaliacoes);
router.delete('/avaliacoes/:id', avaliacaoController.deleteAvaliacao);

module.exports = router;