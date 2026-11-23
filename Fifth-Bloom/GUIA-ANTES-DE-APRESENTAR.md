# Conferência antes da apresentação

- [ ] Preencher `supabase-config.js` com a Project URL e a Publishable key do projeto individual.
- [ ] Confirm email está desligado no Supabase.
- [ ] Abrir o projeto pelo Live Server (não abrir o HTML diretamente pelo sistema de arquivos).
- [ ] Criar um usuário novo em `login.html`.
- [ ] Verificar o usuário em Authentication → Users.
- [ ] Entrar com a mesma conta.
- [ ] Abrir o carrinho sem login e verificar o redirecionamento.
- [ ] Clicar em Sair.
- [ ] Testar senha incorreta.
- [ ] Verificar se o projeto Supabase não está pausado.
- [ ] Conferir se o repositório GitHub não contém Secret key nem senha do banco.

## Ordem dos três scripts de autenticação

Todas as páginas carregam, antes de `</body>`:

1. Biblioteca Supabase JS v2.
2. `supabase-config.js`.
3. `js/auth.js`.

Os scripts específicos da página aparecem depois desses três.
