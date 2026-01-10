import TeacherRepository from '../repositories/TeacherRepository.js';

const getAllTeachers = async (req, res) => {
  try {
    const { page = 1, limit = 10, sort = 'name' } = req.query;

    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      sort,
      customLabels: {
        docs: 'teachers',
        totalDocs: 'totalTeachers',
        totalPages: 'totalPages',
        hasNextPage: 'hasNextPage',
        hasPrevPage: 'hasPrevPage',
      },
    };

    const teachers = await TeacherRepository.findAll(options);

    res.status(200).json({
      success: true,
      message: 'Professores recuperados com sucesso',
      data: teachers,
    });
  } catch (error) {
    console.error('Erro ao buscar professores:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

const searchTeachers = async (req, res) => {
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
        docs: 'teachers',
        totalDocs: 'totalTeachers',
        totalPages: 'totalPages',
        hasNextPage: 'hasNextPage',
        hasPrevPage: 'hasPrevPage',
      },
    };

    const searchResults = await TeacherRepository.search(searchTerm, options);

    res.status(200).json({
      success: true,
      message: 'Busca realizada com sucesso',
      searchTerm,
      data: searchResults,
    });
  } catch (error) {
    console.error('Erro ao buscar professores:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

const getTeacherById = async (req, res) => {
  try {
    const { id } = req.params;

    const teacher = await TeacherRepository.findById(id);

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Professor não encontrado',
      });
    }

    if (!teacher.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Professor não está ativo',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Professor recuperado com sucesso',
      data: teacher,
    });
  } catch (error) {
    console.error('Erro ao buscar professor:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

const createTeacher = async (req, res) => {
  try {
    const { name, email, password, subject, bio } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Nome, email e senha são obrigatórios',
      });
    }

    // Verifica se o email já existe
    const existingTeacher = await TeacherRepository.findByEmail(email);
    if (existingTeacher) {
      return res.status(400).json({
        success: false,
        message: 'Email já cadastrado',
      });
    }

    const savedTeacher = await TeacherRepository.create({
      name,
      email,
      password,
      subject,
      bio,
    });

    res.status(201).json({
      success: true,
      message: 'Professor criado com sucesso',
      data: savedTeacher,
    });
  } catch (error) {
    console.error('Erro ao criar professor:', error);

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
        message: 'Email já cadastrado',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

const updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, subject, bio, isActive } = req.body;

    const teacher = await TeacherRepository.findById(id);

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Professor não encontrado',
      });
    }

    // Se está tentando atualizar o email, verifica se não existe outro professor com esse email
    if (email && email !== teacher.email) {
      const existingTeacher = await TeacherRepository.findByEmail(email);
      if (existingTeacher) {
        return res.status(400).json({
          success: false,
          message: 'Email já cadastrado',
        });
      }
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (subject !== undefined) updateData.subject = subject;
    if (bio !== undefined) updateData.bio = bio;
    if (typeof isActive === 'boolean') updateData.isActive = isActive;

    const updatedTeacher = await TeacherRepository.update(id, updateData);

    res.status(200).json({
      success: true,
      message: 'Professor atualizado com sucesso',
      data: updatedTeacher,
    });
  } catch (error) {
    console.error('Erro ao atualizar professor:', error);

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
        message: 'Email já cadastrado',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

const deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;

    const teacher = await TeacherRepository.findById(id);

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Professor não encontrado',
      });
    }

    // Soft delete
    await TeacherRepository.delete(id);

    res.status(200).json({
      success: true,
      message: 'Professor excluído com sucesso',
    });
  } catch (error) {
    console.error('Erro ao excluir professor:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

export {
  getAllTeachers,
  searchTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
};

