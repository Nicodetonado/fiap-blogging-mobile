import jwt from 'jsonwebtoken';
import TeacherRepository from '../repositories/TeacherRepository.js';
import StudentRepository from '../repositories/StudentRepository.js';

// Middleware para proteger rotas (qualquer usuário autenticado)
export const protect = async (req, res, next) => {
  try {
    let token;

    // Verificar se o token existe no header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Não autorizado - Token não fornecido',
      });
    }

    // Verificar token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'your-secret-key-change-in-production'
    );

    // Buscar usuário com base no role
    let user;
    if (decoded.role === 'teacher') {
      user = await TeacherRepository.findById(decoded.id);
    } else if (decoded.role === 'student') {
      user = await StudentRepository.findById(decoded.id);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Usuário não encontrado',
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Conta inativa',
      });
    }

    // Adicionar usuário e role ao request
    req.user = user;
    req.userRole = decoded.role;

    next();
  } catch (error) {
    console.error('Erro na autenticação:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Token inválido',
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expirado',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Erro ao verificar autenticação',
    });
  }
};

// Middleware para permitir apenas professores
export const teacherOnly = (req, res, next) => {
  if (req.userRole !== 'teacher') {
    return res.status(403).json({
      success: false,
      message: 'Acesso negado - Apenas professores podem acessar',
    });
  }
  next();
};

// Middleware para permitir apenas alunos
export const studentOnly = (req, res, next) => {
  if (req.userRole !== 'student') {
    return res.status(403).json({
      success: false,
      message: 'Acesso negado - Apenas alunos podem acessar',
    });
  }
  next();
};

// Middleware para permitir professores ou alunos específicos
export const teacherOrOwner = (req, res, next) => {
  if (req.userRole === 'teacher') {
    return next();
  }
  
  // Se for aluno, só pode acessar seus próprios dados
  if (req.params.id && req.params.id !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Acesso negado - Você só pode acessar seus próprios dados',
    });
  }
  
  next();
};

