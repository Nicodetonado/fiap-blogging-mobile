# 📱 FIAP Blogging Mobile - Sistema de Blogging Educacional

Aplicação mobile desenvolvida em React Native com Expo para o sistema de blogging educacional FIAP. Permite que professores e alunos acessem e interajam com posts educacionais através de uma interface mobile intuitiva e responsiva.

## 📋 Índice

- [Visão Geral](#-visão-geral)
- [Funcionalidades](#-funcionalidades)
- [Arquitetura](#-arquitetura-da-aplicação)
- [Instalação e Setup](#-instalação-e-setup-completo)
- [Guia de Uso](#-guia-de-uso)
- [Tecnologias](#-tecnologias-utilizadas-e-explicadas)
- [Resolução de Problemas](#-resolução-de-problemas)
- [Credenciais de Teste](#-credenciais-de-teste)
- [Integração com Backend](#-integração-com-backend)

---

## 🎯 Visão Geral

O FIAP Blogging Mobile é uma aplicação completa que oferece:

- **Autenticação JWT** diferenciada para professores e alunos
- **Visualização de posts** com busca e filtros
- **Criação e edição de posts** (apenas professores)
- **Gerenciamento administrativo** completo (apenas professores)
- **Interface responsiva** e otimizada para dispositivos móveis
- **Integração total** com a API REST do backend

---

## ✨ Funcionalidades

### 👥 Para Todos os Usuários

- ✅ Login diferenciado (Professor/Aluno)
- ✅ Visualização de lista de posts com paginação
- ✅ Busca de posts por palavras-chave
- ✅ Visualização detalhada de posts
- ✅ Perfil do usuário
- ✅ Logout

### 👨‍🏫 Para Professores

- ✅ Criar novos posts educacionais
- ✅ Editar posts existentes
- ✅ Excluir posts
- ✅ Gerenciar professores (CRUD completo)
- ✅ Gerenciar alunos (CRUD completo)
- ✅ Painel administrativo

### 👨‍🎓 Para Alunos

- ✅ Visualização de posts (somente leitura)
- ✅ Busca de conteúdo educacional
- ✅ Perfil pessoal

---

## 🏗️ Arquitetura da Aplicação

### Padrão Arquitetural

```
┌─────────────────────────────────────────┐
│           App.js (Root)                 │
│                                         │
│  ┌─────────────────────────────────┐  │
│  │   AuthProvider (Context API)    │  │
│  │   - Estado global autenticação  │  │
│  │   - Token JWT                   │  │
│  │   - Dados usuário               │  │
│  └─────────────────────────────────┘  │
│                 │                       │
│                 ↓                       │
│    ┌───────────────────────┐          │
│    │   Navigation          │          │
│    ├───────────────────────┤          │
│    │ → Posts Stack         │          │
│    │ → Admin Stack         │          │
│    │ → Profile Stack       │          │
│    └───────────────────────┘          │
│                 │                       │
│                 ↓                       │
│         ┌─────────────┐                │
│         │   Screens   │                │
│         └─────────────┘                │
│                 │                       │
│                 ↓                       │
│          ┌────────────┐                │
│          │  Services  │                │
│          │  (Axios)   │                │
│          └────────────┘                │
│                 │                       │
│                 ↓                       │
│            API REST                     │
└─────────────────────────────────────────┘
```

### Estrutura de Diretórios

```
fiap-blogging-mobile/
├── src/
│   ├── config/
│   │   └── api.js                    # URLs e configurações da API
│   ├── contexts/
│   │   └── AuthContext.js            # Context global de autenticação
│   ├── navigation/
│   │   ├── AppNavigator.js           # Navegador principal (Auth vs Main)
│   │   ├── MainTabNavigator.js       # Tabs (Posts, Admin, Profile)
│   │   ├── PostsStackNavigator.js    # Stack de posts
│   │   ├── AdminStackNavigator.js    # Stack administrativo
│   │   └── ProfileStackNavigator.js  # Stack de perfil
│   ├── screens/
│   │   ├── auth/
│   │   │   └── LoginScreen.js        # Login diferenciado
│   │   ├── posts/
│   │   │   ├── PostsListScreen.js    # Lista paginada
│   │   │   ├── PostDetailScreen.js   # Visualização completa
│   │   │   ├── CreatePostScreen.js   # Criar (professor)
│   │   │   └── EditPostScreen.js     # Editar (professor)
│   │   ├── admin/
│   │   │   ├── AdminDashboardScreen.js # Dashboard
│   │   │   ├── teachers/             # CRUD Professores
│   │   │   ├── students/             # CRUD Alunos
│   │   │   └── posts/                # Gerenciar Posts
│   │   └── profile/
│   │       └── ProfileScreen.js      # Perfil + Logout
│   └── services/
│       ├── api.service.js            # Instância Axios configurada
│       ├── auth.service.js           # Login, logout, perfil
│       ├── post.service.js           # CRUD posts
│       ├── teacher.service.js        # CRUD professores
│       └── student.service.js        # CRUD alunos
├── App.js                            # Entry point
├── app.json                          # Configuração Expo
└── package.json                      # Dependências
```

**Total:** 14 telas, 5 serviços, 3 navegadores, 1 contexto global

---

## 🚀 Instalação e Setup Completo

> **⚠️ IMPORTANTE:** Este guia assume que a **API backend já está configurada e rodando**. Se não estiver, configure primeiro a API na pasta `fiap-blogging-api`.

### Pré-requisitos

- ✅ **Node.js 18+** instalado ([Download](https://nodejs.org/))
- ✅ **npm** (vem com Node.js)
- ✅ **Git** instalado
- ✅ **API Backend rodando** (porta 3000)
- ✅ **MongoDB rodando** com dados populados (seed)
- ⚠️ **Não instale expo-cli globalmente** (usamos `npx expo`)

### Passo 1: Configurar e Iniciar a API Backend

```bash
# Entre na pasta da API
cd fiap-blogging-api

# Instale as dependências (incluindo bcryptjs e jsonwebtoken)
npm install

# Crie o arquivo .env (copie do env.example)
cp env.example .env

# Edite o .env e certifique-se de ter:
# JWT_SECRET=senha123
# JWT_EXPIRES_IN=7d

# Inicie o MongoDB (se não estiver rodando)
# Windows: Inicie o serviço MongoDB
# Mac/Linux: mongod

# Popule o banco de dados
npm run seed

# Inicie a API
npm run dev
```

**Verifique se está funcionando:**
```bash
curl http://localhost:3000/health
# Deve retornar: {"status":"OK",...}
```

### Passo 2: Instalar Dependências do Mobile

```bash
# Entre na pasta mobile
cd ../fiap-blogging-mobile

# Instale as dependências
npm install
```

### Passo 3: Configurar Conexão com a API

Abra o arquivo `src/config/api.js` e configure o IP correto:

**Para Android Emulator:**
```javascript
export const API_URL = 'http://10.0.2.2:3000/api';
```

**Para iOS Simulator:**
```javascript
export const API_URL = 'http://localhost:3000/api';
```

**Para Dispositivo Físico:**

1. Descubra seu IP local:
   - **Windows:** `ipconfig` → procure "IPv4 Address"
   - **Mac/Linux:** `ifconfig` → procure "inet"

2. Configure:
```javascript
export const API_URL = 'http://192.168.1.100:3000/api'; // Use SEU IP
```

3. **IMPORTANTE:** Celular e computador devem estar na **mesma rede Wi-Fi**!

### Passo 4: Iniciar o App Mobile

```bash
# Na pasta fiap-blogging-mobile
npx expo start

# Ou limpar cache e iniciar
npx expo start -c

# Ou usar os scripts do package.json
npm start
```

### Passo 5: Executar no Dispositivo

#### Opção A: Dispositivo Físico (Recomendado)

1. **Instale o Expo Go:**
   - [Android - Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **Escaneie o QR Code:**
   - Android: Abra Expo Go e escaneie
   - iOS: Abra a câmera e escaneie

3. **Aguarde carregar** (pode demorar na primeira vez)

#### Opção B: Emulador Android

1. Instale o [Android Studio](https://developer.android.com/studio)
2. Configure um AVD (Android Virtual Device)
3. Inicie o emulador
4. No terminal do Expo, pressione `a`

#### Opção C: Simulador iOS (Apenas Mac)

1. Instale o Xcode (App Store)
2. No terminal do Expo, pressione `i`

### ✅ Verificação

Se tudo deu certo, você deve ver:

1. ✅ Tela de login do app
2. ✅ Consegue fazer login com: `professor@test.com` / `123456`
3. ✅ Vê lista de posts
4. ✅ Consegue criar um post (como professor)

---

## 📖 Guia de Uso

### 1. 🔐 Login

1. Selecione o tipo de usuário (Professor ou Aluno)
2. Digite email e senha
3. Clique em "Entrar"

### 2. 🧭 Navegação Principal

O app possui **3 abas** na parte inferior:

- **📰 Posts:** Visualizar e gerenciar posts
- **⚙️ Administração:** Gerenciar professores, alunos e posts *(apenas professores)*
- **👤 Perfil:** Informações do usuário e logout

### 3. 📝 Gerenciar Posts

#### Visualizar Posts
- Role a lista para ver todos
- Use a barra de busca para filtrar
- Toque em um post para ver detalhes

#### Criar Post *(Professor)*
1. Toque em "Criar Post"
2. Preencha título, conteúdo e tags
3. Toque em "Criar Post"

#### Editar Post *(Professor)*
1. Abra o post
2. Toque em "Editar"
3. Modifique os campos
4. Toque em "Salvar Alterações"

#### Excluir Post *(Professor)*
1. Abra o post
2. Toque em "Excluir"
3. Confirme

### 4. ⚙️ Administração *(Apenas Professores)*

**Dashboard:**
- Gerenciar Professores
- Gerenciar Alunos
- Gerenciar Posts

**CRUD Professores:**
- Ver lista → Editar → Excluir
- Cadastrar novos professores

**CRUD Alunos:**
- Ver lista → Editar → Excluir
- Cadastrar novos alunos

### 5. 👤 Perfil

- Visualize suas informações
- Faça logout

---

## 🛠️ Tecnologias Utilizadas e Explicadas

### 📱 Frontend Mobile

#### **React Native** (0.72.6)
**O que é:** Framework JavaScript para criar apps nativos iOS e Android

**Como funciona:**
- Você escreve código JavaScript/React
- React Native converte para componentes nativos
- Resultado: App 100% nativo com performance

**Por que usar:** Code once, run everywhere + performance nativa

---

#### **Expo** (~49.0.15)
**O que é:** Plataforma que facilita desenvolvimento React Native

**O que oferece:**
- Desenvolvimento sem Xcode/Android Studio
- Hot reload instantâneo
- APIs prontas (câmera, localização, etc)
- OTA Updates (atualizar sem publicar na store)
- **Expo Go:** App para testar em desenvolvimento

**Por que usar:** Acelera o desenvolvimento em 10x, menos configuração

---

#### **React Navigation** (6.x)
**O que é:** Biblioteca de roteamento/navegação

**Tipos usados:**
- **Stack Navigator:** Navegação em pilha (push/pop)
- **Tab Navigator:** Abas na parte inferior

**Por que usar:** Padrão da indústria, altamente customizável

---

#### **Axios**
**O que é:** Cliente HTTP baseado em Promises

**Vantagens sobre fetch:**
- Interceptors (modificar requisições automaticamente)
- Timeouts automáticos
- Transformação de dados
- Melhor tratamento de erros

**Exemplo de uso:**
```javascript
// Em api.service.js
api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

---

#### **AsyncStorage**
**O que é:** Sistema de persistência local chave-valor

**Uso no app:**
- Salvar token JWT
- Salvar dados do usuário
- Dados persistem mesmo fechando o app

**Exemplo:**
```javascript
await AsyncStorage.setItem('@token', token);
const token = await AsyncStorage.getItem('@token');
```

---

#### **Context API**
**O que é:** Sistema nativo do React para estado global

**Como funciona:**
```
<AuthProvider>         ← Fornece estado
  <App>
    <Screen>
      useAuth()        ← Consome estado
```

**Por que usar:** Evita "prop drilling", estado compartilhado facilmente

**No projeto:**
- `AuthContext` gerencia: user, token, isAuthenticated, login(), logout()

---

### 🔧 Backend (API)

#### **bcryptjs**
**O que é:** Biblioteca para hash de senhas

**Como funciona:**
1. Adiciona "salt" (dados aleatórios) à senha
2. Aplica 10 rodadas de hash
3. Resultado é irreversível

**Exemplo:**
```
Input:  "123456"
Output: "$2a$10$N9qo8uLO...CzO8TGaLfCqge" (60 caracteres)
```

**Por que usar:**
- Senhas nunca em texto plano
- Protege contra rainbow tables
- Cada hash é único (mesmo senha igual)

---

#### **JWT (JSON Web Token)**
**O que é:** Padrão para autenticação stateless

**Estrutura:**
```
Header.Payload.Signature
eyJhbGci... (base64)
```

**Como funciona:**
1. Usuário faz login → API gera token
2. Token contém: id do usuário + role (teacher/student)
3. Cliente envia token em cada requisição
4. API valida e permite/nega acesso

**Vantagens:**
- Servidor não precisa guardar sessões
- Escalável (stateless)
- Pode ser verificado offline

**No projeto:**
```javascript
const token = jwt.sign(
  { id: user._id, role: 'teacher' },
  'secret',
  { expiresIn: '7d' }
);
```

---

#### **Express Validator**
**O que é:** Middleware de validação de dados

**Uso:**
```javascript
body('email').isEmail().withMessage('Email inválido')
```

**Por que usar:** Valida antes de chegar no controller

---

## 🔧 Resolução de Problemas

### ❌ Erro: "Network Error" ou "Erro ao carregar dados"

**Causa:** App não consegue se conectar à API

**Soluções:**

1. **Verifique se a API está rodando:**
   ```bash
   curl http://localhost:3000/health
   ```

2. **Verifique o IP em `src/config/api.js`:**
   - Android Emulator: `http://10.0.2.2:3000/api`
   - iOS Simulator: `http://localhost:3000/api`
   - Dispositivo físico: `http://SEU_IP:3000/api`

3. **Mesma rede Wi-Fi:**
   - Computador e celular devem estar na mesma rede

4. **Firewall:**
   - Windows: Permita Node.js no Windows Defender
   - Temporariamente desative para testar

---

### ❌ Erro: "Credenciais inválidas"

**Causas possíveis:**

1. **Seed não foi rodado:**
   ```bash
   cd fiap-blogging-api
   npm run seed
   ```

2. **`.env` não configurado:**
   - Crie `.env` na pasta da API
   - Adicione: `JWT_SECRET=senha123` e `JWT_EXPIRES_IN=7d`

3. **MongoDB não está rodando:**
   - Inicie o serviço MongoDB

---

### ❌ App não carrega no Expo Go

**Soluções:**

1. Reinicie: `Ctrl+C` → `npx expo start`
2. Limpe cache: `npx expo start -c`
3. Atualize Expo Go no celular
4. Reinstale dependências:
   ```bash
   rm -rf node_modules
   npm install
   ```

---

### ❌ Erro: "Legacy expo-cli not supported"

**Solução:** Use `npx expo` ao invés de `expo`:

```bash
# Errado
expo start

# Correto
npx expo start
```

---

## 🔐 Credenciais de Teste

### 👨‍🏫 Professor

```
Email: professor@test.com
Senha: 123456
```

**Permissões:**
- ✅ Ver, criar, editar e excluir posts
- ✅ CRUD completo de professores
- ✅ CRUD completo de alunos
- ✅ Acesso ao painel administrativo

### 👨‍🎓 Aluno

```
Email: aluno@test.com
Senha: 123456
```

**Permissões:**
- ✅ Ver posts (somente leitura)
- ✅ Buscar posts
- ❌ Sem acesso administrativo

---

## 🌐 Integração com Backend

### Endpoints Utilizados

#### 🔐 Autenticação
```
POST /api/auth/login/teacher    - Login professor
POST /api/auth/login/student    - Login aluno
GET  /api/auth/profile           - Obter perfil (requer token)
```

#### 📝 Posts
```
GET    /api/posts                - Listar posts (paginado)
GET    /api/posts/search?q=...   - Buscar posts
GET    /api/posts/:id            - Obter post por ID
POST   /api/posts                - Criar post (professor)
PUT    /api/posts/:id            - Atualizar post (professor)
DELETE /api/posts/:id            - Excluir post (professor)
```

#### 👨‍🏫 Professores
```
GET    /api/teachers             - Listar professores (requer auth)
GET    /api/teachers/:id         - Obter professor por ID
POST   /api/teachers             - Criar professor (professor)
PUT    /api/teachers/:id         - Atualizar professor (professor)
DELETE /api/teachers/:id         - Excluir professor (professor)
```

#### 👨‍🎓 Alunos
```
GET    /api/students             - Listar alunos (professor)
GET    /api/students/:id         - Obter aluno por ID (professor)
POST   /api/students             - Criar aluno (professor)
PUT    /api/students/:id         - Atualizar aluno (professor)
DELETE /api/students/:id         - Excluir aluno (professor)
```

### Fluxo de Autenticação

```
1. Login
   App → POST /api/auth/login/teacher
        { email, password }
   
   API → Valida senha com bcrypt
      → Gera token JWT
      → Retorna { token, user, role }

2. Salvar localmente
   AsyncStorage.setItem('@token', token)
   AsyncStorage.setItem('@user', JSON.stringify(user))

3. Requisições autenticadas
   Todas as requisições incluem:
   Header: "Authorization: Bearer {token}"

4. Validação
   API → Middleware verifica token
      → Decodifica JWT
      → Adiciona user ao req.user
      → Permite/Nega acesso
```

---

## 📊 Estatísticas do Projeto

**Mobile (React Native):**
- 14 telas completas
- 5 serviços de API
- 3 navegadores
- 1 contexto global
- ~3.500 linhas de código

**Backend (Expansões):**
- 3 models novos
- 3 repositories
- 3 controllers
- 4 rotas + validações
- Sistema de auth JWT completo

---

## 📄 Licença

MIT

## 👥 Equipe

Tech Challenge Team - FIAP

---

**Desenvolvido com ❤️ usando React Native + Expo**

Para mais detalhes sobre a API, consulte: [`fiap-blogging-api/README.md`](../fiap-blogging-api/README.md)
