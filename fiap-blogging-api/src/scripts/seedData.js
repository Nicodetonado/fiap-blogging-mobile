import mongoose from 'mongoose';
import Post from '../models/Post.js';
import Teacher from '../models/Teacher.js';
import Student from '../models/Student.js';
import dotenv from 'dotenv';

dotenv.config();

const samplePosts = [
  {
    title: 'Introdução à Programação com JavaScript',
    content: `A programação é uma habilidade fundamental no mundo digital de hoje. Neste post, vamos explorar os conceitos básicos de JavaScript, uma das linguagens de programação mais populares.

JavaScript é uma linguagem de programação interpretada, orientada a objetos, criada em 1995 por Brendan Eich. Ela é amplamente utilizada para desenvolvimento web, tanto no frontend quanto no backend.

Conceitos Básicos:
1. Variáveis e tipos de dados
2. Estruturas de controle
3. Funções
4. Arrays e objetos

Exemplo prático:
\`\`\`javascript
// Declaração de variável
let nome = "João";
const idade = 25;

// Função simples
function saudacao(nome) {
    return "Olá, " + nome + "!";
}

console.log(saudacao("Maria")); // Output: Olá, Maria!
\`\`\`

Este é apenas o começo da sua jornada na programação. Continue praticando e explorando novos conceitos!`,
    author: 'Prof. Ana Silva',
    tags: ['programação', 'javascript', 'educação', 'tecnologia'],
    isPublished: true,
  },
  {
    title: 'Matemática Divertida: Geometria no Cotidiano',
    content: `A geometria está presente em todos os lugares ao nosso redor! Desde as formas dos prédios até os padrões da natureza, a matemática nos ajuda a entender o mundo.

Neste post, vamos explorar como a geometria se manifesta no nosso dia a dia:

1. **Formas Geométricas na Arquitetura**
   - Retângulos nas janelas
   - Círculos nos relógios
   - Triângulos nas estruturas

2. **Padrões da Natureza**
   - Hexágonos nas colmeias
   - Espirais nas conchas
   - Fractais nas folhas

3. **Aplicações Práticas**
   - Cálculo de áreas
   - Medição de volumes
   - Projeções espaciais

Exemplo prático:
Para calcular a área de um círculo: A = π × r²
Onde π (pi) ≈ 3,14159 e r é o raio.

A geometria não é apenas números e fórmulas - é uma forma de ver o mundo com olhos matemáticos!`,
    author: 'Prof. Carlos Mendes',
    tags: ['matemática', 'geometria', 'educação', 'cotidiano'],
    isPublished: true,
  },
  {
    title: 'Ciências: O Ciclo da Água',
    content: `A água é essencial para a vida na Terra. Neste post, vamos entender como funciona o ciclo da água e sua importância para o nosso planeta.

O ciclo da água, também conhecido como ciclo hidrológico, é o processo contínuo de circulação da água na Terra. Ele envolve várias etapas:

**Etapas do Ciclo:**
1. **Evaporação**: A água dos oceanos, rios e lagos evapora com o calor do sol
2. **Condensação**: O vapor d'água se condensa formando nuvens
3. **Precipitação**: A água cai como chuva, neve ou granizo
4. **Infiltração**: Parte da água se infiltra no solo
5. **Escoamento**: A água flui de volta para rios e oceanos

**Importância:**
- Mantém o equilíbrio climático
- Distribui nutrientes pelo planeta
- Sustenta ecossistemas aquáticos
- Fornece água potável

**Curiosidade:**
A água que bebemos hoje é a mesma que existia há milhões de anos! O ciclo da água recicla constantemente este recurso vital.`,
    author: 'Prof. Maria Santos',
    tags: ['ciências', 'água', 'meio ambiente', 'educação'],
    isPublished: true,
  },
  {
    title: 'História: A Revolução Industrial',
    content: `A Revolução Industrial foi um período de grandes transformações que mudou para sempre a forma como vivemos e trabalhamos. Vamos explorar este momento histórico fundamental.

**Contexto Histórico:**
A Revolução Industrial começou na Inglaterra no final do século XVIII e se espalhou pelo mundo nos séculos seguintes.

**Principais Invenções:**
1. **Máquina a Vapor** (James Watt, 1769)
2. **Tear Mecânico** (Edmund Cartwright, 1785)
3. **Locomotiva** (George Stephenson, 1814)
4. **Telégrafo** (Samuel Morse, 1837)

**Impactos Sociais:**
- Urbanização acelerada
- Surgimento da classe operária
- Mudanças nas relações de trabalho
- Avanços tecnológicos

**Legado:**
A Revolução Industrial estabeleceu as bases do mundo moderno, influenciando:
- Sistemas de desenvolvimento
- Organização social
- Desenvolvimento tecnológico
- Globalização

Este período histórico nos ensina como a inovação pode transformar completamente uma sociedade.`,
    author: 'Prof. Roberto Lima',
    tags: ['história', 'revolução industrial', 'educação', 'tecnologia'],
    isPublished: true,
  },
  {
    title: 'Literatura: O Poder da Narrativa',
    content: `A literatura é uma das formas mais poderosas de expressão humana. Através das histórias, podemos explorar emoções, culturas e realidades diferentes da nossa.

**Gêneros Literários:**
1. **Romance**: Narrativas longas com personagens complexos
2. **Conto**: Histórias curtas e impactantes
3. **Poesia**: Expressão artística através de versos
4. **Teatro**: Literatura destinada à representação

**Elementos da Narrativa:**
- **Personagens**: Quem conta a história
- **Enredo**: O que acontece na história
- **Tempo**: Quando a história acontece
- **Espaço**: Onde a história acontece
- **Narrador**: Quem conta a história

**Exemplo de Análise:**
No conto "A Hora da Estrela" de Clarice Lispector, a autora explora temas como:
- Identidade
- Solidão
- Existência humana
- Condição feminina

A literatura nos permite viver milhares de vidas através das páginas de um livro.`,
    author: 'Prof. Fernanda Costa',
    tags: ['literatura', 'narrativa', 'educação', 'arte'],
    isPublished: true,
  },
];

const sampleTeachers = [
  {
    name: 'Prof. Ana Silva',
    email: 'professor@test.com',
    password: '123456',
    subject: 'Programação e Desenvolvimento Web',
    bio: 'Professora com 10 anos de experiência em ensino de tecnologia e programação.',
  },
  {
    name: 'Prof. Carlos Mendes',
    email: 'carlos.mendes@school.com',
    password: '123456',
    subject: 'Matemática',
    bio: 'Especialista em geometria e álgebra aplicada.',
  },
  {
    name: 'Prof. Maria Santos',
    email: 'maria.santos@school.com',
    password: '123456',
    subject: 'Ciências e Biologia',
    bio: 'Apaixonada por educação ambiental e sustentabilidade.',
  },
];

const sampleStudents = [
  {
    name: 'João Pedro Silva',
    email: 'aluno@test.com',
    password: '123456',
    grade: '9º Ano',
    enrollmentNumber: 'EST2024001',
  },
  {
    name: 'Maria Eduarda Costa',
    email: 'maria.costa@student.com',
    password: '123456',
    grade: '8º Ano',
    enrollmentNumber: 'EST2024002',
  },
  {
    name: 'Lucas Oliveira',
    email: 'lucas.oliveira@student.com',
    password: '123456',
    grade: '9º Ano',
    enrollmentNumber: 'EST2024003',
  },
];

const seedDatabase = async () => {
  try {
    // Conectar ao banco
    const mongoURI =
      process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fiap-blogging-api';
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('📦 Conectado ao MongoDB');

    // Limpar dados existentes
    await Post.deleteMany({});
    await Teacher.deleteMany({});
    await Student.deleteMany({});
    console.log('🧹 Dados anteriores removidos');

    // Inserir professores de exemplo (um por um para disparar o hook pre save)
    const createdTeachers = [];
    for (const teacherData of sampleTeachers) {
      const teacher = new Teacher(teacherData);
      await teacher.save();
      createdTeachers.push(teacher);
    }
    console.log(`✅ ${createdTeachers.length} professores criados com sucesso`);

    // Inserir alunos de exemplo (um por um para disparar o hook pre save)
    const createdStudents = [];
    for (const studentData of sampleStudents) {
      const student = new Student(studentData);
      await student.save();
      createdStudents.push(student);
    }
    console.log(`✅ ${createdStudents.length} alunos criados com sucesso`);

    // Inserir posts de exemplo
    const createdPosts = await Post.insertMany(samplePosts);
    console.log(`✅ ${createdPosts.length} posts criados com sucesso`);

    // Mostrar estatísticas
    const totalTeachers = await Teacher.countDocuments();
    const totalStudents = await Student.countDocuments();
    const totalPosts = await Post.countDocuments();
    const publishedPosts = await Post.countDocuments({ isPublished: true });

    console.log('\n📊 Estatísticas:');
    console.log(`- Total de professores: ${totalTeachers}`);
    console.log(`- Total de alunos: ${totalStudents}`);
    console.log(`- Total de posts: ${totalPosts}`);
    console.log(`- Posts publicados: ${publishedPosts}`);
    console.log(`- Posts rascunho: ${totalPosts - publishedPosts}`);

    console.log('\n🎉 Banco de dados populado com sucesso!');
    console.log('\n🔐 Credenciais de Teste:');
    console.log('Professor: professor@test.com / senha: 123456');
    console.log('Aluno: aluno@test.com / senha: 123456');
    console.log('\n🌐 Acesse http://localhost:3000/api/posts para ver os posts');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao popular banco:', error);
    process.exit(1);
  }
};

// Executar se chamado diretamente
if (process.argv[1] && process.argv[1].includes('seedData.js')) {
  seedDatabase();
}

export default seedDatabase;
