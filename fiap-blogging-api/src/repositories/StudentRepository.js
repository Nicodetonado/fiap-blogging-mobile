import Student from '../models/Student.js';

class StudentRepository {
  // Buscar todos os alunos ativos
  static async findAll(options = {}) {
    return await Student.paginate({ isActive: true }, options);
  }

  // Buscar aluno por ID
  static async findById(id) {
    return await Student.findById(id);
  }

  // Buscar aluno por email
  static async findByEmail(email) {
    return await Student.findOne({ email }).select('+password');
  }

  // Buscar aluno por matrícula
  static async findByEnrollmentNumber(enrollmentNumber) {
    return await Student.findOne({ enrollmentNumber });
  }

  // Buscar alunos por termo de busca
  static async search(searchTerm, options = {}) {
    return await Student.paginate(
      {
        $and: [
          { isActive: true },
          {
            $or: [
              { name: { $regex: searchTerm, $options: 'i' } },
              { email: { $regex: searchTerm, $options: 'i' } },
              { grade: { $regex: searchTerm, $options: 'i' } },
              { enrollmentNumber: { $regex: searchTerm, $options: 'i' } },
            ],
          },
        ],
      },
      options
    );
  }

  // Criar novo aluno
  static async create(studentData) {
    const newStudent = new Student(studentData);
    return await newStudent.save();
  }

  // Atualizar aluno
  static async update(id, updateData) {
    const student = await Student.findById(id);
    if (!student) return null;

    // Atualiza apenas os campos fornecidos (exceto password que é tratado separadamente)
    Object.keys(updateData).forEach(key => {
      if (updateData[key] !== undefined && key !== 'password') {
        student[key] = updateData[key];
      }
    });

    return await student.save();
  }

  // Atualizar senha
  static async updatePassword(id, newPassword) {
    const student = await Student.findById(id).select('+password');
    if (!student) return null;
    
    student.password = newPassword;
    return await student.save();
  }

  // Excluir aluno (soft delete)
  static async delete(id) {
    return await Student.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );
  }

  // Excluir aluno permanentemente
  static async hardDelete(id) {
    return await Student.findByIdAndDelete(id);
  }

  // Contar alunos ativos
  static async countActive() {
    return await Student.countDocuments({ isActive: true });
  }

  // Buscar alunos por série
  static async findByGrade(grade, options = {}) {
    return await Student.paginate(
      {
        grade: { $regex: grade, $options: 'i' },
        isActive: true,
      },
      options
    );
  }
}

export default StudentRepository;

