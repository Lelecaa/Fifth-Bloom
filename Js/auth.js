
/*
  FIFTH BLOOM — AUTENTICAÇÃO

  Cadastro, login, logout e proteção de páginas
  utilizando o Supabase Auth.
*/

(() => {
    "use strict";

    const supabaseClient = window.supabaseClient;

    // Exibe mensagens nos formulários.
    function showMessage(element, message, type = "error") {
        if (!element) return;

        element.textContent = message;
        element.className = `form-message ${type}`;
        element.hidden = false;
    }

    // Traduz os erros mais comuns do Supabase.
    function translateAuthError(error) {
        const message = (error?.message || "").toLowerCase();

        console.error("Erro retornado pelo Supabase:", error);

        if (message.includes("already registered") ||
            message.includes("already exists")) {
            return "Este e-mail já está cadastrado. Tente entrar.";
        }

        if (message.includes("invalid login credentials")) {
            return "E-mail ou senha incorretos.";
        }

        if (message.includes("password") &&
            (message.includes("at least") || message.includes("characters"))) {
            return "A senha precisa ter pelo menos 6 caracteres.";
        }

        if (message.includes("invalid email")) {
            return "Digite um endereço de e-mail válido.";
        }

        if (message.includes("email not confirmed")) {
            return "Confirme seu e-mail antes de entrar.";
        }

        if (message.includes("signup is disabled")) {
            return "O cadastro está desativado nas configurações do Supabase.";
        }

        if (message.includes("rate limit")) {
            return "Muitas tentativas. Aguarde um pouco e tente novamente.";
        }

        if (message.includes("fetch") ||
            message.includes("network")) {
            return "Não foi possível conectar. Verifique sua internet.";
        }

        return error?.message
            ? `Erro: ${error.message}`
            : "Não foi possível concluir a operação. Tente novamente.";
    }

    // Verifica se o Supabase foi carregado.
    function checkSupabase(messageBox) {
        if (!supabaseClient) {
            showMessage(
                messageBox,
                "A conexão com o Supabase não foi carregada. Verifique o arquivo supabase-config.js."
            );
            console.error("supabaseClient não encontrado.");
            return false;
        }

        return true;
    }

    // Define para onde o usuário será encaminhado após o login.
    function getRedirectTarget() {
        const params = new URLSearchParams(window.location.search);
        const target = params.get("redirect");

        if (
            target &&
            !target.startsWith("http") &&
            !target.startsWith("//") &&
            !target.includes("..")
        ) {
            return target;
        }

        return "carrinho.html";
    }

    // Atualiza o cabeçalho conforme o usuário conectado.
    function renderUser(user) {
        const userName =
            user?.user_metadata?.full_name ||
            user?.email?.split("@")[0] ||
            "usuário";

        document.querySelectorAll("[data-user-name]").forEach((element) => {
            element.textContent = user ? `Olá, ${userName}!` : "";
        });

        document.querySelectorAll("[data-auth-link]").forEach((element) => {
            element.textContent = user ? "Minha conta" : "Entrar";
            element.href = user ? "carrinho.html" : "login.html";
        });

        document.querySelectorAll("[data-logout]").forEach((element) => {
            element.hidden = !user;
        });
    }

    // Protege páginas que possuem data-protected="true".
    async function protectPage() {
        if (document.body.dataset.protected !== "true") return;

        if (!checkSupabase()) {
            return;
        }

        try {
            const { data, error } = await supabaseClient.auth.getSession();

            if (error || !data.session) {
                const currentPage =
                    window.location.pathname.split("/").pop() ||
                    "carrinho.html";

                window.location.replace(
                    "login.html?redirect=" +
                    encodeURIComponent(currentPage)
                );
                return;
            }

            renderUser(data.session.user);

        } catch (error) {
            console.error("Erro ao verificar sessão:", error);
            window.location.replace("login.html");
        }
    }

    // CADASTRO
    const signupForm = document.querySelector("#signup-form");

    if (signupForm) {
        signupForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const messageBox =
                signupForm.querySelector(".form-message");

            const nameInput =
                signupForm.querySelector("#signup-name");

            const emailInput =
                signupForm.querySelector("#signup-email");

            const passwordInput =
                signupForm.querySelector("#signup-password");

            const confirmInput =
                signupForm.querySelector("#signup-confirm-password");

            const submitButton =
                signupForm.querySelector('[type="submit"]');

            if (!nameInput || !emailInput ||
                !passwordInput || !confirmInput) {
                showMessage(
                    messageBox,
                    "Não foi possível localizar todos os campos do cadastro."
                );
                console.error("Verifique os IDs dos campos do formulário de cadastro.");
                return;
            }

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const password = passwordInput.value;
            const confirmPassword = confirmInput.value;

            if (!name || !email || !password) {
                showMessage(messageBox, "Preencha todos os campos.");
                return;
            }

            if (password !== confirmPassword) {
                showMessage(messageBox, "As senhas não são iguais.");
                return;
            }

            if (password.length < 6) {
                showMessage(
                    messageBox,
                    "A senha precisa ter pelo menos 6 caracteres."
                );
                return;
            }

            if (!checkSupabase(messageBox)) return;

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Criando conta...";
            }

            try {
                const { data, error } =
                    await supabaseClient.auth.signUp({
                        email,
                        password,
                        options: {
                            data: {
                                full_name: name
                            }
                        }
                    });

                if (error) {
                    showMessage(messageBox, translateAuthError(error));
                    return;
                }

                if (data.session) {
                    showMessage(
                        messageBox,
                        "Cadastro realizado! Sua conta já está conectada.",
                        "success"
                    );

                    window.setTimeout(() => {
                        window.location.href = getRedirectTarget();
                    }, 900);

                } else {
                    showMessage(
                        messageBox,
                        "Cadastro realizado! Verifique seu e-mail para confirmar a conta, se solicitado.",
                        "success"
                    );
                }

            } catch (error) {
                showMessage(messageBox, translateAuthError(error));

            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = "Criar conta";
                }
            }
        });
    }

    // LOGIN
    const loginForm = document.querySelector("#login-form");

    if (loginForm) {
        loginForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const messageBox =
                loginForm.querySelector(".form-message");

            const emailInput =
                loginForm.querySelector("#login-email");

            const passwordInput =
                loginForm.querySelector("#login-password");

            const submitButton =
                loginForm.querySelector('[type="submit"]');

            if (!emailInput || !passwordInput) {
                showMessage(
                    messageBox,
                    "Não foi possível localizar os campos de login."
                );
                return;
            }

            const email = emailInput.value.trim();
            const password = passwordInput.value;

            if (!email || !password) {
                showMessage(
                    messageBox,
                    "Informe seu e-mail e sua senha."
                );
                return;
            }

            if (!checkSupabase(messageBox)) return;

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Entrando...";
            }

            try {
                const { error } =
                    await supabaseClient.auth.signInWithPassword({
                        email,
                        password
                    });

                if (error) {
                    showMessage(messageBox, translateAuthError(error));
                    return;
                }

                showMessage(
                    messageBox,
                    "Login realizado com sucesso!",
                    "success"
                );

                window.setTimeout(() => {
                    window.location.href = getRedirectTarget();
                }, 500);

            } catch (error) {
                showMessage(messageBox, translateAuthError(error));

            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = "Entrar";
                }
            }
        });
    }

    // LOGOUT
    document.querySelectorAll("[data-logout]").forEach((button) => {
        button.addEventListener("click", async () => {
            if (!supabaseClient) {
                console.error("Supabase não está conectado.");
                return;
            }

            try {
                const { error } = await supabaseClient.auth.signOut();

                if (error) {
                    console.error("Erro ao sair:", error);
                    alert("Não foi possível sair. Tente novamente.");
                    return;
                }

                window.location.href = "fifth.html";

            } catch (error) {
                console.error("Erro no logout:", error);
                alert("Ocorreu um erro ao sair da conta.");
            }
        });
    });

    // MOSTRAR OU ESCONDER SENHA
    document.querySelectorAll("[data-toggle-password]").forEach((button) => {
        button.addEventListener("click", () => {
            const input = document.querySelector(
                button.dataset.togglePassword
            );

            if (!input) return;

            input.type =
                input.type === "password" ? "text" : "password";

            button.textContent =
                input.type === "password" ? "Mostrar" : "Esconder";
        });
    });

    // ALTERNAR ENTRE LOGIN E CADASTRO
    document.querySelectorAll("[data-show-form]").forEach((button) => {
        button.addEventListener("click", () => {
            const target = button.dataset.showForm;

            document.querySelectorAll(".auth-panel").forEach((panel) => {
                panel.hidden = panel.id !== target;
            });
        });
    });

    // ATUALIZA A SESSÃO E O CABEÇALHO
    if (supabaseClient) {
        supabaseClient.auth.getSession().then(({ data, error }) => {
            if (error) {
                console.error("Erro ao recuperar sessão:", error);
                return;
            }

            renderUser(data.session?.user || null);
        });

        supabaseClient.auth.onAuthStateChange((_event, session) => {
            renderUser(session?.user || null);
        });
    }

    // EXECUTA A PROTEÇÃO DA PÁGINA.
    protectPage();

})();
