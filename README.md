# 🎓 FIAP Blogging - Sistema de Blogging Educacional

Sistema completo de blogging educacional desenvolvido para a FIAP, composto por uma API REST em Node.js e uma aplicação mobile em React Native.

## 📂 Estrutura do Projeto

```
fiap-blogging/
├── fiap-blogging-api/       # Backend - API REST
│   ├── src/                 # Código-fonte
│   ├── package.json
│   └── README.md
│
└── fiap-blogging-mobile/    # Frontend - App Mobile React Native
    ├── src/                 # Código-fonte
    ├── package.json
    └── README.md
```

## 🚀 Quick Start

### Pré-requisitos

- Node.js 18+
- MongoDB
- Expo CLI (para o mobile)
- Git

### Instalação Rápida

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/fiap-blogging.git
cd fiap-blogging

# Backend - API
cd fiap-blogging-api
npm install
cp env.example .env
npm run seed
npm run dev

# Mobile - Em outro terminal
cd ../fiap-blogging-mobile
npm install
npm start
```

Para instruções detalhadas, veja:
- [Guia de Instalação do Mobile](./fiap-blogging-mobile/INSTALL.md)
- [Documentação da API](./fiap-blogging-api/README.md)
- [Documentação Estendida da API](./fiap-blogging-api/README_EXTENDED.md)

## 🎯 Funcionalidades

### Para Professores
- ✅ Criar, editar e excluir posts educacionais
- ✅ Gerenciar professores (CRUD completo)
- ✅ Gerenciar alunos (CRUD completo)
- ✅ Painel administrativo completo

### Para Alunos
- ✅ Visualizar posts educacionais
- ✅ Buscar conteúdo por palavras-chave
- ✅ Ver detalhes completos dos posts

### Geral
- ✅ Autenticação JWT segura
- ✅ Interface mobile responsiva
- ✅ Integração completa com API REST
- ✅ Sistema de busca e filtros
- ✅ Paginação de conteúdo

## 🔐 Credenciais de Teste

### Professor
```
Email: professor@test.com
Senha: 123456
```

### Aluno
```
Email: aluno@test.com
Senha: 123456
```

## 🛠️ Tecnologias

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcryptjs
- express-validator

### Mobile
- React Native 0.72.6
- Expo ~49.0.15
- React Navigation 6.x
- Axios
- AsyncStorage

## 📱 Screenshots

*Adicione screenshots do app aqui*

## 🧪 Testes

### Backend
```bash
cd fiap-blogging-api
npm test
```

## 📖 Documentação Completa

- [API - README Principal](./fiap-blogging-api/README.md)
- [API - Documentação Estendida](./fiap-blogging-api/README_EXTENDED.md)
- [Mobile - README](./fiap-blogging-mobile/README.md)
- [Mobile - Guia de Instalação](./fiap-blogging-mobile/INSTALL.md)

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

MIT License - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👥 Equipe

Tech Challenge Team - FIAP

## 🆘 Suporte

Para problemas ou dúvidas:
- Abra uma [issue](https://github.com/seu-usuario/fiap-blogging/issues)
- Consulte a [documentação](./fiap-blogging-mobile/INSTALL.md)

---

**Desenvolvido com ❤️ para educação**

