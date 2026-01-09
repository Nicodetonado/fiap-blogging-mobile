# 📤 Guia: Como Subir o Projeto para o GitHub

## Passo 1: Criar Repositório no GitHub

1. Acesse [github.com](https://github.com) e faça login
2. Clique no botão **"+"** no canto superior direito
3. Selecione **"New repository"**
4. Preencha:
   - **Repository name:** `fiap-blogging` (ou o nome que preferir)
   - **Description:** "Sistema de blogging educacional - FIAP Tech Challenge"
   - **Visibility:** Public ou Private (sua escolha)
   - ⚠️ **NÃO** marque "Initialize with README" (já temos um)
   - ⚠️ **NÃO** adicione .gitignore ou license ainda
5. Clique em **"Create repository"**

## Passo 2: Preparar o Projeto Localmente

Abra o terminal na pasta raiz do projeto (`reposN/`) e execute:

### 2.1 Inicializar o Git

```bash
git init
```

### 2.2 Adicionar Todos os Arquivos

```bash
git add .
```

### 2.3 Verificar o que será commitado

```bash
git status
```

Você deve ver:
- ✅ Arquivos em verde (serão commitados)
- ❌ Se houver arquivos que NÃO devem ser enviados (como `node_modules/`, `.env`), verifique o `.gitignore`

### 2.4 Fazer o Primeiro Commit

```bash
git commit -m "Initial commit: FIAP Blogging System - API + Mobile App"
```

## Passo 3: Conectar ao Repositório Remoto

Substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub:

```bash
git remote add origin https://github.com/SEU-USUARIO/fiap-blogging.git
```

Para verificar se foi adicionado corretamente:

```bash
git remote -v
```

## Passo 4: Fazer o Push

### 4.1 Criar e fazer push da branch principal

```bash
git branch -M main
git push -u origin main
```

Se pedir autenticação:
- **Usuário:** Seu username do GitHub
- **Senha:** Use um [Personal Access Token](https://github.com/settings/tokens) (não sua senha normal)

### 4.2 Como criar um Personal Access Token (se necessário)

1. Acesse: https://github.com/settings/tokens
2. Clique em **"Generate new token"** → **"Generate new token (classic)"**
3. Dê um nome (ex: "FIAP Blogging")
4. Selecione os escopos:
   - ✅ `repo` (todos os sub-itens)
5. Clique em **"Generate token"**
6. **COPIE O TOKEN** (ele só aparece uma vez!)
7. Use este token como senha ao fazer push

## Passo 5: Verificar no GitHub

1. Acesse seu repositório no GitHub
2. Você deve ver:
   - ✅ Todos os arquivos
   - ✅ README.md renderizado na página principal
   - ✅ Duas pastas principais: `fiap-blogging-api` e `fiap-blogging-mobile`

## 📋 Comandos Resumidos (Copia e Cola)

Depois de criar o repositório no GitHub:

```bash
# Na pasta raiz do projeto (reposN/)
git init
git add .
git commit -m "Initial commit: FIAP Blogging System - API + Mobile App"
git remote add origin https://github.com/SEU-USUARIO/fiap-blogging.git
git branch -M main
git push -u origin main
```

⚠️ **Lembre-se de substituir `SEU-USUARIO` pelo seu username do GitHub!**

## 🔄 Comandos para Futuras Atualizações

Depois que o repositório estiver configurado, para enviar novas alterações:

```bash
# Verificar alterações
git status

# Adicionar arquivos modificados
git add .

# Ou adicionar arquivos específicos
git add arquivo1.js arquivo2.js

# Fazer commit
git commit -m "Descrição das alterações"

# Enviar para o GitHub
git push
```

## 🌿 Trabalhando com Branches (Opcional)

Para trabalhar em novas features:

```bash
# Criar e mudar para nova branch
git checkout -b feature/nova-funcionalidade

# Fazer alterações e commits
git add .
git commit -m "Add nova funcionalidade"

# Enviar branch para o GitHub
git push -u origin feature/nova-funcionalidade
```

Depois, no GitHub, você pode criar um Pull Request para mesclar na main.

## ⚠️ Arquivos que NÃO devem ir para o GitHub

Certifique-se de que estes arquivos estão listados no `.gitignore`:

- ❌ `node_modules/` (dependências - podem ser reinstaladas)
- ❌ `.env` (variáveis de ambiente - contêm segredos)
- ❌ `coverage/` (relatórios de testes)
- ❌ `.DS_Store` (arquivos do macOS)
- ❌ `*.log` (arquivos de log)

Se você acidentalmente enviou algo sensível:

```bash
# Remover arquivo do repositório (mas manter localmente)
git rm --cached arquivo-sensivel.env
git commit -m "Remove sensitive file"
git push
```

## 🔒 Proteger Informações Sensíveis

### Antes de fazer push:

1. **Verifique o `.env`:**
   - ✅ Deve estar no `.gitignore`
   - ✅ NÃO deve aparecer ao fazer `git status`

2. **Use `env.example`:**
   - ✅ Já criado com valores de exemplo
   - ✅ Este SIM pode ir para o GitHub

3. **Tokens e Senhas:**
   - ❌ Nunca commite tokens reais
   - ❌ Nunca commite senhas de produção
   - ✅ Use valores de exemplo/placeholder no env.example

## 🎉 Pronto!

Seu projeto agora está no GitHub! 🚀

### Próximos Passos (Opcional):

1. **Adicionar badges ao README:**
   - Build status
   - License
   - Node version

2. **Configurar GitHub Actions:**
   - CI/CD automático
   - Testes automáticos

3. **Adicionar Issues e Projects:**
   - Organizar tarefas
   - Roadmap do projeto

4. **Adicionar CONTRIBUTING.md:**
   - Guia para contribuidores

5. **Adicionar LICENSE:**
   - Definir a licença do projeto

---

**Dúvidas?** Consulte a [documentação oficial do Git](https://git-scm.com/doc) ou [GitHub Docs](https://docs.github.com/).

