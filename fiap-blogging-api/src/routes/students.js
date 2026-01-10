import express from 'express';
import { body, param, query, validationResult } from 'express-validator';
import {
  getAllStudents,
  searchStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} from '../controllers/studentController.js';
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

const createStudentValidation = [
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
  body('grade')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Série não pode ter mais de 50 caracteres'),
  body('enrollmentNumber')
    .optional()
    .trim(),
  validateRequest,
];

const updateStudentValidation = [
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
  body('grade')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Série não pode ter mais de 50 caracteres'),
  body('enrollmentNumber')
    .optional()
    .trim(),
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

// Rotas protegidas - apenas professores podem gerenciar alunos
router.get('/', protect, teacherOnly, getAllStudents);
router.get('/search', protect, teacherOnly, searchValidation, searchStudents);
router.get('/:id', protect, teacherOnly, idValidation, getStudentById);
router.post('/', protect, teacherOnly, createStudentValidation, createStudent);
router.put('/:id', protect, teacherOnly, updateStudentValidation, updateStudent);
router.delete('/:id', protect, teacherOnly, idValidation, deleteStudent);

export default router;

