# Guia de Solução de Problemas - STEM Beyond Capitals

## ✅ Problema Resolvido: Tela Branca

### Causa
A tela branca estava sendo causada pela falta do arquivo `.env` com as credenciais do Sanity CMS.

### Solução Aplicada
1. Criado arquivo `.env` com valores placeholder
2. Servidor de desenvolvimento reiniciado
3. Site agora está funcionando em: **http://localhost:5174**

---

## 🌐 Acessando o Site

O site está rodando em:
```
http://localhost:5174
```

**Nota:** A porta mudou de 5173 para 5174 porque a porta anterior estava em uso.

---

## 📝 Próximos Passos

### 1. O Site Está Funcionando (Sem Conteúdo)

O site agora carrega corretamente, mas você verá mensagens como:
- "No featured articles yet. Check back soon!"
- "No upcoming olympiads at the moment. Check back soon!"

**Isso é normal!** O site está funcionando, mas não tem conteúdo porque o Sanity CMS ainda não foi configurado.

### 2. Para Adicionar Conteúdo (Configurar Sanity)

#### Opção A: Configuração Completa do Sanity (Recomendado)

1. **Criar conta no Sanity:**
   - Acesse: https://www.sanity.io
   - Crie uma conta gratuita

2. **Instalar Sanity CLI:**
   ```bash
   npm install -g @sanity/cli
   ```

3. **Criar projeto Sanity:**
   ```bash
   cd ..
   mkdir stem-sanity-studio
   cd stem-sanity-studio
   sanity init
   ```
   
   Durante a inicialização:
   - Escolha "Create new project"
   - Nome do projeto: "STEM Beyond Capitals"
   - Dataset: "production"
   - Template: "Clean project"

4. **Copiar os schemas:**
   - Copie os arquivos da pasta `STEMBeyondCapitals/schemas/` para `stem-sanity-studio/schemas/`

5. **Atualizar o arquivo `.env`:**
   - Abra o arquivo `.env` em `STEMBeyondCapitals/`
   - Substitua `placeholder` pelo seu Project ID (encontrado no dashboard do Sanity)
   ```
   VITE_SANITY_PROJECT_ID=seu_project_id_aqui
   VITE_SANITY_DATASET=production
   VITE_SANITY_API_VERSION=2024-01-01
   ```

6. **Iniciar o Sanity Studio:**
   ```bash
   cd stem-sanity-studio
   sanity start
   ```
   
7. **Adicionar conteúdo:**
   - Acesse: http://localhost:3333
   - Crie artigos e olimpíadas
   - Marque alguns artigos como "Featured" para aparecerem na home

8. **Reiniciar o site:**
   ```bash
   cd ../STEMBeyondCapitals
   npm run dev
   ```

#### Opção B: Testar Sem Sanity (Dados Mock)

Se você quiser testar o site sem configurar o Sanity agora, posso criar dados de exemplo (mock data) para você ver como ficará.

---

## 🔧 Comandos Úteis

### Iniciar o servidor de desenvolvimento:
```bash
cd "C:\Users\USUARIO\Desktop\STEM Beyond Capitals\STEMBeyondCapitals"
npm run dev
```

### Parar o servidor:
Pressione `Ctrl + C` no terminal

### Build para produção:
```bash
npm run build
```

---

## ❓ Problemas Comuns

### Porta em uso
Se você ver "Port 5173 is in use", o Vite automaticamente usará outra porta (5174, 5175, etc.). Isso é normal.

### Tela branca após mudanças
1. Verifique o console do navegador (F12) para erros
2. Reinicie o servidor de desenvolvimento
3. Limpe o cache do navegador (Ctrl + Shift + R)

### Conteúdo não aparece
- Verifique se o arquivo `.env` tem as credenciais corretas do Sanity
- Verifique se você criou conteúdo no Sanity Studio
- Reinicie o servidor após mudar o `.env`

---

## 📚 Recursos

- **README completo:** `README.md` na pasta do projeto
- **Documentação Sanity:** https://www.sanity.io/docs
- **Documentação React Router:** https://reactrouter.com
- **Documentação Vite:** https://vitejs.dev

---

## ✨ Status Atual

- ✅ Projeto criado e configurado
- ✅ Servidor de desenvolvimento rodando
- ✅ Site carregando sem erros
- ✅ Todas as páginas funcionando (Home, About, Articles, Olympiads)
- ✅ Design responsivo implementado
- ⏳ Aguardando configuração do Sanity CMS para adicionar conteúdo

**O site está pronto para uso! Só falta adicionar o conteúdo através do Sanity CMS.**
