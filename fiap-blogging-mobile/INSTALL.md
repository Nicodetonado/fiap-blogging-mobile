# 🚀 Guia de Instalação - FIAP Blogging Mobile

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** versão 18 ou superior
  - Baixe em: https://nodejs.org/
  - Verifique: `node --version`

- **npm** (vem com Node.js)
  - Verifique: `npm --version`

- **Git**
  - Baixe em: https://git-scm.com/
  - Verifique: `git --version`

## Passo 1: Instalar as Dependências da API

Primeiro, precisamos instalar as dependências da API backend:

```bash
# Navegue até a pasta da API
cd fiap-blogging-api

# Instale as novas dependências
npm install bcryptjs jsonwebtoken

# Ou reinstale todas as dependências
npm install
```

## Passo 2: Configurar Variáveis de Ambiente da API

Crie um arquivo `.env` na raiz da pasta `fiap-blogging-api` baseado no `env.example`:

```bash
# Copie o arquivo de exemplo
cp env.example .env
```

Edite o arquivo `.env` e ajuste as configurações conforme necessário:

```env
PORT=3000
NODE_ENV=development

MONGODB_URI=mongodb://127.0.0.1:27017/fiap-blogging-api

RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

JWT_SECRET=seu-segredo-super-secreto-mude-em-producao
JWT_EXPIRES_IN=7d
```

## Passo 3: Iniciar a API

```bash
# Na pasta fiap-blogging-api
npm run dev

# Ou em produção
npm start
```

Verifique se a API está funcionando:
```bash
curl http://localhost:3000/health
```

Deverá retornar:
```json
{
  "status": "OK",
  "message": "API de Blogging funcionando corretamente",
  "timestamp": "..."
}
```

## Passo 4: Popular o Banco de Dados

Com a API rodando, popule o banco com dados de exemplo:

```bash
# Em outro terminal, na pasta fiap-blogging-api
npm run seed
```

Isso criará:
- 3 professores (incluindo as credenciais de teste)
- 3 alunos (incluindo as credenciais de teste)
- 5 posts de exemplo

## Passo 5: Instalar Dependências do Mobile

> **⚠️ Importante:** A partir do Node.js 17+, não é mais necessário instalar o `expo-cli` globalmente. O Expo agora usa um CLI local através do `npx`.

Navegue até a pasta do mobile e instale as dependências:

```bash
cd ../fiap-blogging-mobile
npm install
```

## Passo 6: Configurar o Endereço da API

Edite o arquivo `src/config/api.js` para apontar para o endereço correto da API:

### Para Android Emulator:
```javascript
export const API_URL = 'http://10.0.2.2:3000/api';
```

### Para iOS Simulator:
```javascript
export const API_URL = 'http://localhost:3000/api';
```

### Para Dispositivo Físico:

Primeiro, descubra seu IP local:

**Windows:**
```bash
ipconfig
```
Procure por "IPv4 Address"

**Mac/Linux:**
```bash
ifconfig
# ou
ip addr show
```
Procure por "inet"

Depois, configure:
```javascript
export const API_URL = 'http://SEU_IP_LOCAL:3000/api';
// Exemplo: export const API_URL = 'http://192.168.1.100:3000/api';
```

## Passo 7: Iniciar o Aplicativo Mobile

```bash
# Na pasta fiap-blogging-mobile
npx expo start

# Ou, se preferir, limpar o cache ao iniciar
npx expo start -c
```

O Expo Dev Tools será aberto no navegador e um QR code será exibido no terminal.

## Passo 8: Executar no Dispositivo

### Opção A: Dispositivo Físico (Recomendado para iniciantes)

1. **Instale o Expo Go:**
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent
   - iOS: https://apps.apple.com/app/expo-go/id982107779

2. **Conecte seu dispositivo:**
   - Certifique-se de que o computador e o celular estão na **mesma rede Wi-Fi**

3. **Escaneie o QR Code:**
   - Android: Use o app Expo Go para escanearn
   - iOS: Use a câmera nativa do iPhone

### Opção B: Emulador Android

1. **Instale o Android Studio:**
   - Baixe em: https://developer.android.com/studio

2. **Configure o AVD (Android Virtual Device):**
   - Abra Android Studio
   - Tools → AVD Manager
   - Create Virtual Device
   - Escolha um dispositivo (ex: Pixel 5)
   - Escolha uma API (ex: API 31)
   - Finish

3. **Inicie o emulador:**
   - No AVD Manager, clique no botão Play do dispositivo

4. **Execute o app:**
   - No terminal do Expo, pressione `a`
   - Ou no navegador (Expo Dev Tools), clique em "Run on Android device/emulator"

### Opção C: Simulador iOS (Apenas Mac)

1. **Instale o Xcode:**
   - Baixe na App Store

2. **Instale as ferramentas de linha de comando:**
   ```bash
   xcode-select --install
   ```

3. **Execute o app:**
   - No terminal do Expo, pressione `i`
   - Ou no navegador (Expo Dev Tools), clique em "Run on iOS simulator"

## Verificação

Se tudo estiver correto, você deverá:

1. Ver a tela de login do aplicativo
2. Conseguir fazer login com as credenciais:
   - **Professor:** professor@test.com / 123456
   - **Aluno:** aluno@test.com / 123456
3. Navegar pelas telas e ver os posts de exemplo

## Problemas Comuns

### Erro de Conexão com a API

**Sintoma:** "Network Error" ou "Erro ao carregar dados"

**Soluções:**
1. Verifique se a API está rodando: `curl http://localhost:3000/health`
2. Verifique o IP configurado em `src/config/api.js`
3. Para dispositivo físico, certifique-se de estar na mesma rede Wi-Fi
4. Verifique o firewall (Windows Defender ou outros)

### Expo não inicia

**Soluções:**
1. Limpe o cache: `npx expo start -c`
2. Reinstale dependências: `rm -rf node_modules && npm install`
3. Se estiver usando Node.js 17+, não precisa do expo-cli global - use `npx expo`

### Problemas com MongoDB

**Soluções:**
1. Certifique-se de que o MongoDB está instalado e rodando
2. Verifique a URI de conexão no `.env`
3. Teste a conexão: `mongo` (ou `mongosh` para versões novas)

## Suporte Adicional

Para mais informações, consulte:
- [README.md](./README.md) - Documentação completa
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)

## Comandos Úteis

```bash
# Iniciar o Expo
npx expo start

# Limpar cache do Expo
npx expo start -c

# Reinstalar dependências
rm -rf node_modules && npm install

# Ver logs do Metro Bundler
npx expo start

# Executar diretamente em plataforma específica (requer emulador/simulador)
npx expo start --android
npx expo start --ios
npx expo start --web

# Ou usar os scripts do package.json
npm run android
npm run ios
npm run web
```

### Observações Importantes

- **Node.js 17+**: Não instale o `expo-cli` globalmente. Use sempre `npx expo`.
- **Expo Go**: Necessário no dispositivo físico para testar o app.
- **Mesma Rede Wi-Fi**: Computador e celular devem estar na mesma rede.
- **Firewall**: Pode bloquear a conexão. Permita Node.js no firewall se necessário.

---

**Pronto! Agora você pode começar a usar o FIAP Blogging Mobile! 🎉**

