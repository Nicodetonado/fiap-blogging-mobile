import StudentRepository from '../repositories/StudentRepository.js';

const getAllStudents = async (req, res) => {
  try {
    const { page = 1, limit = 10, sort = 'name' } = req.query;

    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      sort,
      customLabels: {
        docs: 'students',
        totalDocs: 'totalStudents',
        totalPages: 'totalPages',
        hasNextPage: 'hasNextPage',
        hasPrevPage: 'hasPrevPage',
      },
    };

    const students = await StudentRepository.findAll(options);

    res.status(200).json({
      success: true,
      message: 'Alunos recuperados com sucesso',
      data: students,
    });
  } catch (error) {
    console.error('Erro ao buscar alunos:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

const searchStudents = async (req, res) => {
  try {
    const { q: searchTerm, page = 1, limit = 10 } = req.query;

    if (!searchTerm || searchTerm.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Termo de busca deve ter pelo menos 2 caracteres',
      });
    }

    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      sort: 'name',
      customLabels: {
        docs: 'students',
        totalDocs: 'totalStudents',
        totalPages: 'totalPages',
        hasNextPage: 'hasNextPage',
        hasPrevPage: 'hasPrevPage',
      },
    };

    const searchResults = await StudentRepository.search(searchTerm, options);

    res.status(200).json({
      success: true,
      message: 'Busca realizada com sucesso',
      searchTerm,
      data: searchResults,
    });
  } catch (error) {
    console.error('Erro ao buscar alunos:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await StudentRepository.findById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Aluno não encontrado',
      });
    }

    if (!student.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Aluno não está ativo',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Aluno recuperado com sucesso',
      data: student,
    });
  } catch (error) {
    console.error('Erro ao buscar aluno:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

const createStudent = async (req, res) => {
  try {
    const { name, email, password, grade, enrollmentNumber } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Nome, email e senha são obrigatórios',
      });
    }

    // Verifica se o email já existe
    const existingStudent = await StudentRepository.findByEmail(email);
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: 'Email já cadastrado',
      });
    }

    // Verifica se a matrícula já existe
    if (enrollmentNumber) {
      const existingEnrollment = await StudentRepository.findByEnrollmentNumber(enrollmentNumber);
      if (existingEnrollment) {
        return res.status(400).json({
          success: false,
          message: 'Número de matrícula já cadastrado',
        });
      }
    }

    const savedStudent = await StudentRepository.create({
      name,
      email,
      password,
      grade,
      enrollmentNumber,
    });

    res.status(201).json({
      success: true,
      message: 'Aluno criado com sucesso',
      data: savedStudent,
    });
  } catch (error) {
    console.error('Erro ao criar aluno:', error);

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Dados inválidos',
        errors: Object.values(error.errors).map(err => err.message),
      });
    }

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email ou número de matrícula já cadastrado',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, grade, enrollmentNumber, isActive } = req.body;

    const student = await StudentRepository.findById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Aluno não encontrado',
      });
    }

    // Se está tentando atualizar o email, verifica se não existe outro aluno com esse email
    if (email && email !== student.email) {
      const existingStudent = await StudentRepository.findByEmail(email);
      if (existingStudent) {
        return res.status(400).json({
          success: false,
          message: 'Email já cadastrado',
        });
      }
    }

    // Se está tentando atualizar a matrícula, verifica se não existe outro aluno com essa matrícula
    if (enrollmentNumber && enrollmentNumber !== student.enrollmentNumber) {
      const existingEnrollment = await StudentRepository.findByEnrollmentNumber(enrollmentNumber);
      if (existingEnrollment) {
        return res.status(400).json({
          success: false,
          message: 'Número de matrícula já cadastrado',
        });
      }
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (grade !== undefined) updateData.grade = grade;
    if (enrollmentNumber !== undefined) updateData.enrollmentNumber = enrollmentNumber;
    if (typeof isActive === 'boolean') updateData.isActive = isActive;

    const updatedStudent = await StudentRepository.update(id, updateData);

    res.status(200).json({
      success: true,
      message: 'Aluno atualizado com sucesso',
      data: updatedStudent,
    });
  } catch (error) {
    console.error('Erro ao atualizar aluno:', error);

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Dados inválidos',
        errors: Object.values(error.errors).map(err => err.message),
      });
    }

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email ou número de matrícula já cadastrado',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await StudentRepository.findById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Aluno não encontrado',
      });
    }

    // Soft delete
    await StudentRepository.delete(id);

    res.status(200).json({
      success: true,
      message: 'Aluno excluído com sucesso',
    });
  } catch (error) {
    console.error('Erro ao excluir aluno:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

export {
  getAllStudents,
  searchStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};

