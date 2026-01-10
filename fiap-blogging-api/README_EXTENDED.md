# 🔧 API de Blogging - Documentação Estendida

## Novos Recursos Adicionados

Esta API foi expandida para incluir funcionalidades de autenticação e gerenciamento de usuários (professores e alunos).

### Novas Funcionalidades

#### Autenticação JWT
- ✅ Login diferenciado para professores e alunos
- ✅ Tokens JWT com expiração configurável
- ✅ Middleware de proteção de rotas
- ✅ Controle de permissões por tipo de usuário

#### Professores
- ✅ CRUD completo de professores
- ✅ Autenticação com email e senha
- ✅ Permissões administrativas
- ✅ Gerenciamento de disciplinas e biografia

#### Alunos
- ✅ CRUD completo de alunos
- ✅ Autenticação com email e senha
- ✅ Permissões de visualização
- ✅ Gerenciamento de série e matrícula

## Instalação das Novas Dependências

```bash
npm install bcryptjs jsonwebtoken
```

## Configuração

Adicione as seguintes variáveis ao seu `.env`:

```env
JWT_SECRET=seu-segredo-super-secreto-mude-em-producao
JWT_EXPIRES_IN=7d
```

## Novos Endpoints

### Autenticação

#### Login de Professor
```http
POST /api/auth/login/teacher
Content-Type: application/json

{
  "email": "professor@test.com",
  "password": "123456"
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Login realizado com sucesso",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "_id": "...",
      "name": "Prof. Ana Silva",
      "email": "professor@test.com",
      "subject": "Programação",
      "bio": "..."
    },
    "role": "teacher"
  }
}
```

#### Login de Aluno
```http
POST /api/auth/login/student
Content-Type: application/json

{
  "email": "aluno@test.com",
  "password": "123456"
}
```

#### Obter Perfil
```http
GET /api/auth/profile
Authorization: Bearer {token}
```

### Professores

#### Listar Professores
```http
GET /api/teachers?page=1&limit=10
Authorization: Bearer {token}
```

#### Buscar Professores
```http
GET /api/teachers/search?q=Ana
Authorization: Bearer {token}
```

#### Obter Professor por ID
```http
GET /api/teachers/:id
Authorization: Bearer {token}
```

#### Criar Professor
```http
POST /api/teachers
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Prof. João Silva",
  "email": "joao@school.com",
  "password": "123456",
  "subject": "Matemática",
  "bio": "Professor de matemática"
}
```

**Apenas professores autenticados podem criar outros professores.**

#### Atualizar Professor
```http
PUT /api/teachers/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Prof. João Silva Santos",
  "subject": "Matemática Avançada"
}
```

#### Excluir Professor
```http
DELETE /api/teachers/:id
Authorization: Bearer {token}
```

### Alunos

#### Listar Alunos
```http
GET /api/students?page=1&limit=10
Authorization: Bearer {token}
```

**Apenas professores podem listar alunos.**

#### Buscar Alunos
```http
GET /api/students/search?q=João
Authorization: Bearer {token}
```

#### Obter Aluno por ID
```http
GET /api/students/:id
Authorization: Bearer {token}
```

#### Criar Aluno
```http
POST /api/students
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Maria Silva",
  "email": "maria@student.com",
  "password": "123456",
  "grade": "9º Ano",
  "enrollmentNumber": "EST2024010"
}
```

**Apenas professores podem criar alunos.**

#### Atualizar Aluno
```http
PUT /api/students/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Maria Silva Santos",
  "grade": "1º Ano Ensino Médio"
}
```

#### Excluir Aluno
```http
DELETE /api/students/:id
Authorization: Bearer {token}
```

## Controle de Permissões

### Professores podem:
- ✅ Ver todos os posts
- ✅ Criar posts
- ✅ Editar posts
- ✅ Excluir posts
- ✅ Ver todos os professores
- ✅ Criar professores
- ✅ Editar professores
- ✅ Excluir professores
- ✅ Ver todos os alunos
- ✅ Criar alunos
- ✅ Editar alunos
- ✅ Excluir alunos

### Alunos podem:
- ✅ Ver posts publicados
- ✅ Buscar posts
- ❌ Criar posts
- ❌ Editar posts
- ❌ Excluir posts
- ❌ Ver professores
- ❌ Ver alunos

## Middlewares de Autenticação

### `protect`
Protege rotas exigindo token JWT válido.

```javascript
import { protect } from '../middleware/auth.js';

router.get('/protected', protect, controller);
```

### `teacherOnly`
Permite acesso apenas para professores.

```javascript
import { protect, teacherOnly } from '../middleware/auth.js';

router.post('/admin', protect, teacherOnly, controller);
```

### `studentOnly`
Permite acesso apenas para alunos.

```javascript
import { protect, studentOnly } from '../middleware/auth.js';

router.get('/student', protect, studentOnly, controller);
```

## Modelos de Dados

### Teacher
```javascript
{
  name: String,        // required, 2-100 caracteres
  email: String,       // required, único, email válido
  password: String,    // required, hash bcrypt, mínimo 6 caracteres
  subject: String,     // opcional, máximo 100 caracteres
  bio: String,         // opcional, máximo 500 caracteres
  isActive: Boolean,   // default: true
  createdAt: Date,
  updatedAt: Date
}
```

### Student
```javascript
{
  name: String,              // required, 2-100 caracteres
  email: String,             // required, único, email válido
  password: String,          // required, hash bcrypt, mínimo 6 caracteres
  grade: String,             // opcional, máximo 50 caracteres
  enrollmentNumber: String,  // opcional, único
  isActive: Boolean,         // default: true
  createdAt: Date,
  updatedAt: Date
}
```

## Seed Data

O script de seed foi atualizado para incluir:

- 3 professores de exemplo
- 3 alunos de exemplo
- 5 posts de exemplo

Execute:
```bash
npm run seed
```

## Credenciais de Teste

### Professor:
- Email: `professor@test.com`
- Senha: `123456`

### Aluno:
- Email: `aluno@test.com`
- Senha: `123456`

## Segurança

### Senhas
- Todas as senhas são hashadas com bcrypt (salt rounds: 10)
- Senhas nunca são retornadas nas respostas da API

### Tokens JWT
- Tokens expiram após 7 dias (configurável)
- Tokens são validados em cada requisição protegida
- Tokens inválidos ou expirados retornam erro 401

### Rate Limiting
- Configurado para prevenir abuso
- Padrão: 100 requisições por 15 minutos por IP

## Testando com cURL

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login/teacher \
  -H "Content-Type: application/json" \
  -d '{"email":"professor@test.com","password":"123456"}'
```

### Requisição Autenticada
```bash
curl -X GET http://localhost:3000/api/teachers \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

## Testando com Postman/Insomnia

1. Importe a coleção de endpoints
2. Configure a variável de ambiente `baseUrl` para `http://localhost:3000/api`
3. Faça login e copie o token
4. Configure o header `Authorization: Bearer {token}` para requisições protegidas

## Próximos Passos

- [ ] Adicionar refresh tokens
- [ ] Implementar recuperação de senha
- [ ] Adicionar upload de fotos de perfil
- [ ] Implementar sistema de permissões mais granular
- [ ] Adicionar logs de auditoria

## Suporte

Para problemas ou dúvidas, consulte o [README.md](./README.md) principal ou abra uma issue no repositório.

