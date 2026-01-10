# 📱 FIAP Blogging Mobile - Sistema de Blogging Educacional

Aplicação mobile desenvolvida em React Native com Expo para o sistema de blogging educacional FIAP. Permite que professores e alunos acessem e interajam com posts educacionais através de uma interface mobile intuitiva e responsiva.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Arquitetura da Aplicação](#arquitetura-da-aplicação)
- [Setup Inicial](#setup-inicial)
- [Guia de Uso](#guia-de-uso)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Credenciais de Teste](#credenciais-de-teste)

## 🎯 Visão Geral

O FIAP Blogging Mobile é uma aplicação completa que oferece:

- **Autenticação** diferenciada para professores e alunos
- **Visualização de posts** com busca e filtros
- **Criação e edição de posts** (apenas professores)
- **Gerenciamento administrativo** completo (apenas professores)
- **Interface responsiva** e otimizada para dispositivos móveis
- **Integração total** com a API REST do backend

## ✨ Funcionalidades

### Para Todos os Usuários

- ✅ Login diferenciado (Professor/Aluno)
- ✅ Visualização de lista de posts com paginação
- ✅ Busca de posts por palavras-chave
- ✅ Visualização detalhada de posts
- ✅ Perfil do usuário
- ✅ Logout

### Para Professores

- ✅ Criar novos posts educacionais
- ✅ Editar posts existentes
- ✅ Excluir posts
- ✅ Gerenciar professores (CRUD completo)
- ✅ Gerenciar alunos (CRUD completo)
- ✅ Painel administrativo

### Para Alunos

- ✅ Visualização de posts (somente leitura)
- ✅ Busca de conteúdo educacional
- ✅ Perfil pessoal

## 🏗️ Arquitetura da Aplicação

### Padrão Arquitetural

- **Context API** para gerenciamento de estado global (autenticação)
- **Navigation** com React Navigation (Stack e Tabs)
- **Service Layer** para comunicação com a API
- **Component-Based Architecture** com componentes funcionais e hooks

### Estrutura de Diretórios

```
fiap-blogging-mobile/
├── src/
│   ├── config/
│   │   └── api.js                    # Configurações da API
│   ├── contexts/
│   │   └── AuthContext.js            # Context de autenticação
│   ├── navigation/
│   │   ├── AppNavigator.js           # Navegador principal
│   │   ├── MainTabNavigator.js       # Tabs principais
│   │   ├── PostsStackNavigator.js    # Stack de posts
│   │   ├── AdminStackNavigator.js    # Stack administrativo
│   │   └── ProfileStackNavigator.js  # Stack de perfil
│   ├── screens/
│   │   ├── auth/
│   │   │   └── LoginScreen.js        # Tela de login
│   │   ├── posts/
│   │   │   ├── PostsListScreen.js    # Lista de posts
│   │   │   ├── PostDetailScreen.js   # Detalhe do post
│   │   │   ├── CreatePostScreen.js   # Criar post
│   │   │   └── EditPostScreen.js     # Editar post
│   │   ├── admin/
│   │   │   ├── AdminDashboardScreen.js
│   │   │   ├── teachers/             # Gerenciamento de professores
│   │   │   ├── students/             # Gerenciamento de alunos
│   │   │   └── posts/                # Gerenciamento de posts
│   │   └── profile/
│   │       └── ProfileScreen.js      # Perfil do usuário
│   └── services/
│       ├── api.service.js            # Instância do axios
│       ├── auth.service.js           # Serviços de autenticação
│       ├── post.service.js           # Serviços de posts
│       ├── teacher.service.js        # Serviços de professores
│       └── student.service.js        # Serviços de alunos
├── App.js                            # Componente principal
├── app.json                          # Configuração do Expo
├── babel.config.js                   # Configuração do Babel
└── package.json                      # Dependências do projeto
```

## 🚀 Setup Inicial

> **📢 Importante para Node.js 17+:** O novo Expo CLI não requer instalação global. Use `npx expo` em todos os comandos. O legacy `expo-cli` global não é mais suportado em Node.js 17+.

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn
- **Não é necessário** instalar expo-cli globalmente (usamos `npx expo`)
- Dispositivo físico com o app Expo Go OU
- Emulador Android/iOS configurado

### Instalação

#### 1. Instalar Dependências

```bash
cd fiap-blogging-mobile
npm install
```

#### 2. Configurar API

Edite o arquivo `src/config/api.js` para apontar para o endereço correto da API:

```javascript
// Para Android Emulator
export const API_URL = 'http://10.0.2.2:3000/api';

// Para iOS Simulator
export const API_URL = 'http://localhost:3000/api';

// Para dispositivo físico (ajuste o IP)
export const API_URL = 'http://192.168.1.100:3000/api';
```

**Como descobrir seu IP local:**

- **Windows**: `ipconfig` no CMD
- **Mac/Linux**: `ifconfig` no Terminal
- Procure por "IPv4 Address" ou "inet"

#### 3. Iniciar o Projeto

```bash
# Iniciar servidor Expo (usa npx internamente via package.json)
npm start

# Ou use npx diretamente
npx expo start

# Limpar cache e iniciar
npx expo start -c

# Ou diretamente em uma plataforma específica
npm run android  # Android (requer emulador)
npm run ios      # iOS (requer simulador - apenas Mac)
npm run web      # Web (limitado)
```

#### 4. Testar no Dispositivo

**Dispositivo Físico:**
1. Instale o app "Expo Go" na Play Store ou App Store
2. Escaneie o QR code exibido no terminal
3. Aguarde o app carregar

**Emulador:**
1. Certifique-se de ter o Android Studio (Android) ou Xcode (iOS) instalado
2. Inicie o emulador
3. Pressione `a` (Android) ou `i` (iOS) no terminal do Expo

## 📖 Guia de Uso

### 1. Login

1. Abra o aplicativo
2. Selecione o tipo de usuário (Professor ou Aluno)
3. Digite email e senha
4. Clique em "Entrar"

### 2. Navegação Principal

O app possui 3 abas principais (2 para alunos):

- **Posts**: Visualizar e gerenciar posts
- **Administração**: Gerenciar professores, alunos e posts (apenas professores)
- **Perfil**: Visualizar informações do usuário e fazer logout

### 3. Posts

**Visualizar Posts:**
- Role a lista para ver todos os posts
- Use a barra de busca para filtrar
- Toque em um post para ver detalhes completos

**Criar Post (Professor):**
1. Na aba Posts, toque em "Criar Post"
2. Preencha título, conteúdo e tags
3. Toque em "Criar Post"

**Editar Post (Professor):**
1. Abra o post
2. Toque em "Editar"
3. Modifique os campos desejados
4. Toque em "Salvar Alterações"

**Excluir Post (Professor):**
1. Abra o post
2. Toque em "Excluir"
3. Confirme a exclusão

### 4. Administração (Professores)

**Dashboard Administrativo:**
- Acesse a aba "Administração"
- Escolha entre gerenciar professores, alunos ou posts

**Gerenciar Professores:**
1. Na aba Administração, toque em "Gerenciar Professores"
2. Visualize a lista de professores
3. Use os botões para editar ou excluir
4. Toque em "Cadastrar Professor" para adicionar novo

**Gerenciar Alunos:**
1. Na aba Administração, toque em "Gerenciar Alunos"
2. Visualize a lista de alunos
3. Use os botões para editar ou excluir
4. Toque em "Cadastrar Aluno" para adicionar novo

**Gerenciar Posts:**
1. Na aba Administração, toque em "Gerenciar Posts"
2. Visualize todos os posts do sistema
3. Use os botões para visualizar, editar ou excluir

### 5. Perfil

1. Acesse a aba "Perfil"
2. Visualize suas informações
3. Toque em "Sair" para fazer logout

## 🛠️ Tecnologias Utilizadas

### Core

- **React Native** 0.72.6 - Framework mobile
- **Expo** ~49.0.15 - Plataforma de desenvolvimento
- **React** 18.2.0 - Biblioteca UI

### Navegação

- **React Navigation** 6.x - Navegação entre telas
  - Stack Navigator - Navegação em pilha
  - Tab Navigator - Navegação por abas

### Estado e Dados

- **Context API** - Gerenciamento de estado global
- **AsyncStorage** - Persistência local de dados
- **Axios** - Cliente HTTP para API REST

### UI/UX

- **React Native Gesture Handler** - Gestos e interações
- **React Native Safe Area Context** - Áreas seguras
- **Ionicons** (via @expo/vector-icons) - Ícones

## 🔐 Credenciais de Teste

Para testar a aplicação, use as seguintes credenciais:

### Professor

```
Email: professor@test.com
Senha: 123456
```

**Permissões:**
- Visualizar posts
- Criar posts
- Editar posts
- Excluir posts
- Gerenciar professores
- Gerenciar alunos

### Aluno

```
Email: aluno@test.com
Senha: 123456
```

**Permissões:**
- Visualizar posts (somente leitura)
- Buscar posts

## 🔧 Resolução de Problemas

### Erro de Conexão com a API

**Problema:** "Network Error" ou "Erro ao carregar dados"

**Soluções:**

1. **Verifique se a API está rodando:**
   ```bash
   curl http://localhost:3000/health
   ```

2. **Configure o IP correto em `src/config/api.js`:**
   - Android Emulator: `http://10.0.2.2:3000/api`
   - iOS Simulator: `http://localhost:3000/api`
   - Dispositivo físico: `http://SEU_IP_LOCAL:3000/api`

3. **Certifique-se de que o firewall não está bloqueando:**
   - Windows: Permita Node.js no Windows Defender
   - Mac: Verifique as configurações de firewall

4. **Verifique se está na mesma rede (dispositivo físico):**
   - Computador e celular devem estar na mesma rede Wi-Fi

### App não carrega no Expo Go

**Soluções:**

1. Reinicie o servidor Expo: `Ctrl+C` e `npm start` novamente
2. Limpe o cache: `npx expo start -c`
3. Atualize o Expo Go para a versão mais recente no celular
4. Verifique se as versões do SDK são compatíveis
5. **Node.js 17+**: Use `npx expo start` ao invés de `expo start`

### Erros de Dependências

```bash
# Limpar cache e reinstalar
rm -rf node_modules
rm package-lock.json
npm install
```

## 📱 Testando a Aplicação

### Fluxo de Teste Completo

#### Como Professor:

1. **Login** como professor
2. **Visualizar** lista de posts na tela inicial
3. **Buscar** posts usando a barra de busca
4. **Criar** um novo post
5. **Editar** um post existente
6. **Excluir** um post
7. **Acessar** aba Administração
8. **Gerenciar** professores (criar, editar, excluir)
9. **Gerenciar** alunos (criar, editar, excluir)
10. **Gerenciar** posts pelo painel administrativo
11. **Visualizar** perfil
12. **Fazer** logout

#### Como Aluno:

1. **Login** como aluno
2. **Visualizar** lista de posts
3. **Buscar** posts
4. **Ver** detalhes de um post
5. **Visualizar** perfil
6. **Fazer** logout

## 🌐 Integração com Backend

A aplicação se integra com a API REST do backend através dos seguintes endpoints:

### Autenticação
- `POST /api/auth/login/teacher` - Login de professor
- `POST /api/auth/login/student` - Login de aluno
- `GET /api/auth/profile` - Obter perfil do usuário

### Posts
- `GET /api/posts` - Listar posts (paginado)
- `GET /api/posts/search?q={termo}` - Buscar posts
- `GET /api/posts/:id` - Obter post por ID
- `POST /api/posts` - Criar post (requer autenticação)
- `PUT /api/posts/:id` - Atualizar post (requer autenticação)
- `DELETE /api/posts/:id` - Excluir post (requer autenticação)

### Professores
- `GET /api/teachers` - Listar professores
- `GET /api/teachers/:id` - Obter professor por ID
- `POST /api/teachers` - Criar professor (requer autenticação)
- `PUT /api/teachers/:id` - Atualizar professor (requer autenticação)
- `DELETE /api/teachers/:id` - Excluir professor (requer autenticação)

### Alunos
- `GET /api/students` - Listar alunos
- `GET /api/students/:id` - Obter aluno por ID
- `POST /api/students` - Criar aluno (requer autenticação)
- `PUT /api/students/:id` - Atualizar aluno (requer autenticação)
- `DELETE /api/students/:id` - Excluir aluno (requer autenticação)

## 📄 Licença

MIT

## 👥 Equipe

Tech Challenge Team - FIAP

---

**Desenvolvido com ❤️ usando React Native e Expo**

