const express = require('express');
const router = express.Router();
const userAuthController = require('../controllers/userAuthController');
const userLocalController = require('../controllers/userLocalController');
const userAvaliacaoController = require('../controllers/userAvaliacaoController');
const authMiddleware = require('../middleware/auth');

// Rotas de autenticação
router.post('/cadastro', userAuthController.registerUser);
router.post('/login', userAuthController.loginUser);

// Rotas públicas para visualização de locais
router.get('/locais', userLocalController.getLocais);
router.get('/locais/:id', userLocalController.getLocalById);

router.get('/locais/:id/avaliacoes', userAvaliacaoController.getAvaliacoesByLocalId); 

// Rotas protegidas para avaliações e perfil
router.use(authMiddleware.verifyUserToken);

// Rotas de Avaliações
router.post('/avaliacoes', userAvaliacaoController.addAvaliacao);
router.delete('/avaliacoes/:id', userAvaliacaoController.deleteAvaliacao);

// Rotas de Perfil
router.get('/perfil', userAuthController.getProfile);
router.put('/perfil', userAuthController.updateProfile);
router.delete('/perfil', userAuthController.deleteAccount);

module.exports = router;