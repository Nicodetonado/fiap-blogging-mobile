import jwt from 'jsonwebtoken';
import TeacherRepository from '../repositories/TeacherRepository.js';
import StudentRepository from '../repositories/StudentRepository.js';

// Gerar token JWT
const generateToken = (id, role) => {
  const secret = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
  const expiresIn = process.env.JWT_EXPIRES_IN?.trim() || '7d';
  
  return jwt.sign(
    { id, role },
    secret,
    { expiresIn }
  );
};

// Login de professor
const loginTeacher = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email e senha são obrigatórios',
      });
    }

    // Buscar professor por email (com senha)
    const teacher = await TeacherRepository.findByEmail(email);

    if (!teacher) {
      return res.status(401).json({
        success: false,
        message: 'Credenciais inválidas',
      });
    }

    if (!teacher.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Conta inativa',
      });
    }

    // Verificar senha
    const isPasswordValid = await teacher.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Credenciais inválidas',
      });
    }

    // Gerar token
    const token = generateToken(teacher._id, 'teacher');

    // Remover senha do objeto de retorno
    const teacherData = teacher.toJSON();
    delete teacherData.password;

    res.status(200).json({
      success: true,
      message: 'Login realizado com sucesso',
      data: {
        token,
        user: teacherData,
        role: 'teacher',
      },
    });
  } catch (error) {
    console.error('Erro ao fazer login:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Login de aluno
const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email e senha são obrigatórios',
      });
    }

    // Buscar aluno por email (com senha)
    const student = await StudentRepository.findByEmail(email);

    if (!student) {
      return res.status(401).json({
        success: false,
        message: 'Credenciais inválidas',
      });
    }

    if (!student.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Conta inativa',
      });
    }

    // Verificar senha
    const isPasswordValid = await student.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Credenciais inválidas',
      });
    }

    // Gerar token
    const token = generateToken(student._id, 'student');

    // Remover senha do objeto de retorno
    const studentData = student.toJSON();
    delete studentData.password;

    res.status(200).json({
      success: true,
      message: 'Login realizado com sucesso',
      data: {
        token,
        user: studentData,
        role: 'student',
      },
    });
  } catch (error) {
    console.error('Erro ao fazer login:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Obter perfil do usuário logado
const getProfile = async (req, res) => {
  try {
    const { user } = req;

    res.status(200).json({
      success: true,
      message: 'Perfil recuperado com sucesso',
      data: user,
    });
  } catch (error) {
    console.error('Erro ao buscar perfil:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

export { loginTeacher, loginStudent, getProfile };

