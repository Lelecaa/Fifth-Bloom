# Fifth Bloom

Projeto acadêmico de loja virtual demonstrativa de beleza e autocuidado, desenvolvido com HTML, CSS, JavaScript e Supabase Authentication.

## Funcionalidades

- Páginas de início, produtos, lançamentos, promoções e sobre nós.
- Catálogo com pesquisa, filtro por categoria e ordenação.
- Carrinho de demonstração com inclusão, remoção e alteração de quantidade.
- Cadastro com nome, e-mail e senha usando `auth.signUp`.
- Login com `auth.signInWithPassword`.
- Logout com `auth.signOut`.
- Proteção da página do carrinho: visitantes são encaminhados ao login.
- Retorno à página protegida após login.
- Exibição do nome da pessoa conectada.
- Mensagens de erro em português.
- Botão para mostrar/esconder senha.
- Layout adaptado para celular.

## 1. Configurar o Supabase

1. Crie um projeto no [Supabase](https://supabase.com/dashboard).
2. No painel, abra **Authentication → Sign In / Providers → Email**.
3. Desative **Confirm email**, conforme solicitado na atividade.
4. Abra **Project Settings → API Keys** (ou a área de conexão do projeto).
5. Copie a **Project URL** e a **Publishable key** (`sb_publishable_...`).
6. Abra `supabase-config.js` e substitua:
   - `COLE_AQUI_SUA_PROJECT_URL`
   - `COLE_AQUI_SUA_PUBLISHABLE_KEY`

**Nunca use ou publique a Secret key (`sb_secret_...`) nem a senha do banco de dados.**

## 2. Executar o site

Abra a pasta no VS Code e execute `fifth.html` com a extensão Live Server. Também é possível hospedar os arquivos em um servidor estático.

## 3. Testar a autenticação

1. Acesse `login.html`.
2. Crie uma conta com nome, e-mail e senha.
3. Confira o usuário em **Supabase → Authentication → Users**.
4. Entre com a mesma conta.
5. Abra `carrinho.html` e confira o nome no cabeçalho.
6. Clique em **Sair** e tente abrir `carrinho.html` novamente.
7. Teste uma senha incorreta para conferir a mensagem em português.

## Estrutura

```text
Fifth-Bloom/
├── assets/
├── js/
│   ├── auth.js
│   ├── catalog.js
│   ├── products-data.js
│   └── site.js
├── fifth.html
├── produtos.html
├── lancamentos.html
├── promocoes.html
├── sobre.html
├── login.html
├── carrinho.html
├── style.css
├── supabase-config.js
└── README.md
```

## Sobre os dados

Os produtos e preços deste projeto são dados demonstrativos armazenados em `js/products-data.js`. O carrinho usa `localStorage` apenas para manter os itens no navegador. O cadastro e a autenticação de usuários são realizados pelo Supabase Auth.

O projeto não processa pagamentos reais.

## Segurança

A chave Publishable pode aparecer no código do navegador. Ela não substitui políticas de segurança. Nunca adicione a Secret key ou credenciais do banco ao repositório. Se no futuro forem criadas tabelas com dados privados, configure políticas RLS adequadas antes de disponibilizá-las publicamente.
