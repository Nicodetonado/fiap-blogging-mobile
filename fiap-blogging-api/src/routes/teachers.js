import express from 'express';
import { body, param, query, validationResult } from 'express-validator';
import {
  getAllTeachers,
  searchTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
} from '../controllers/teacherController.js';
import { protect, teacherOnly } from '../middleware/auth.js';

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

const createTeacherValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Nome deve ter entre 2 e 100 caracteres'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Senha deve ter pelo menos 6 caracteres'),
  body('subject')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Disciplina não pode ter mais de 100 caracteres'),
  body('bio')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Biografia não pode ter mais de 500 caracteres'),
  validateRequest,
];

const updateTeacherValidation = [
  param('id').isMongoId().withMessage('ID inválido'),
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Nome deve ter entre 2 e 100 caracteres'),
  body('email')
    .optional()
    .trim()
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),
  body('subject')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Disciplina não pode ter mais de 100 caracteres'),
  body('bio')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Biografia não pode ter mais de 500 caracteres'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive deve ser um booleano'),
  validateRequest,
];

const idValidation = [
  param('id').isMongoId().withMessage('ID inválido'),
  validateRequest,
];

const searchValidation = [
  query('q')
    .trim()
    .isLength({ min: 2 })
    .withMessage('Termo de busca deve ter pelo menos 2 caracteres'),
  validateRequest,
];

// Rotas públicas (ou com autenticação básica)
router.get('/', protect, getAllTeachers);
router.get('/search', protect, searchValidation, searchTeachers);
router.get('/:id', protect, idValidation, getTeacherById);

// Rotas protegidas - apenas professores
router.post('/', protect, teacherOnly, createTeacherValidation, createTeacher);
router.put('/:id', protect, teacherOnly, updateTeacherValidation, updateTeacher);
router.delete('/:id', protect, teacherOnly, idValidation, deleteTeacher);

export default router;

