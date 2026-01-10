import express from 'express';
import { body, validationResult } from 'express-validator';
import { loginTeacher, loginStudent, getProfile } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Dados inválidos',
      errors: errors.array(),
    });
  }
  next();
};

const loginValidation = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Senha é obrigatória'),
  validateRequest,
];

// Rotas de autenticação
router.post('/login/teacher', loginValidation, loginTeacher);
router.post('/login/student', loginValidation, loginStudent);
router.get('/profile', protect, getProfile);

export default router;

