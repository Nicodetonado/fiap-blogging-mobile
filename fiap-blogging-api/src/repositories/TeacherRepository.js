import Teacher from '../models/Teacher.js';

class TeacherRepository {
  // Buscar todos os professores ativos
  static async findAll(options = {}) {
    return await Teacher.paginate({ isActive: true }, options);
  }

  // Buscar professor por ID
  static async findById(id) {
    return await Teacher.findById(id);
  }

  // Buscar professor por email
  static async findByEmail(email) {
    return await Teacher.findOne({ email }).select('+password');
  }

  // Buscar professores por termo de busca
  static async search(searchTerm, options = {}) {
    return await Teacher.paginate(
      {
        $and: [
          { isActive: true },
          {
            $or: [
              { name: { $regex: searchTerm, $options: 'i' } },
              { email: { $regex: searchTerm, $options: 'i' } },
              { subject: { $regex: searchTerm, $options: 'i' } },
            ],
          },
        ],
      },
      options
    );
  }

  // Criar novo professor
  static async create(teacherData) {
    const newTeacher = new Teacher(teacherData);
    return await newTeacher.save();
  }

  // Atualizar professor
  static async update(id, updateData) {
    const teacher = await Teacher.findById(id);
    if (!teacher) return null;

    // Atualiza apenas os campos fornecidos (exceto password que é tratado separadamente)
    Object.keys(updateData).forEach(key => {
      if (updateData[key] !== undefined && key !== 'password') {
        teacher[key] = updateData[key];
      }
    });

    return await teacher.save();
  }

  // Atualizar senha
  static async updatePassword(id, newPassword) {
    const teacher = await Teacher.findById(id).select('+password');
    if (!teacher) return null;
    
    teacher.password = newPassword;
    return await teacher.save();
  }

  // Excluir professor (soft delete)
  static async delete(id) {
    return await Teacher.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );
  }

  // Excluir professor permanentemente
  static async hardDelete(id) {
    return await Teacher.findByIdAndDelete(id);
  }

  // Contar professores ativos
  static async countActive() {
    return await Teacher.countDocuments({ isActive: true });
  }

  // Buscar professores por disciplina
  static async findBySubject(subject, options = {}) {
    return await Teacher.paginate(
      {
        subject: { $regex: subject, $options: 'i' },
        isActive: true,
      },
      options
    );
  }
}

export default TeacherRepository;

