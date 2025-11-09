const API_URL = "/api/usuario";

async function cadastrarUsuario() {
    const nome = document.getElementById("nome").value;
    const login = document.getElementById("novoLogin").value;
    const senha = document.getElementById("novaSenha").value;
    const role = document.getElementById("role").value;

    const usuario = { nome, login, senha, role };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(usuario)
        });

        if (response.ok) {
            mostrarMensagem("Usuário cadastrado com sucesso!", "success");
        } else {
            mostrarMensagem("Erro ao cadastrar usuário.", "error");
        }
    } catch (err) {
        mostrarMensagem("Falha na conexão com o servidor.", "error");
    }
}

async function login() {
    const login = document.getElementById("login").value;
    const senha = document.getElementById("senha").value;
    const token = btoa(`${login}:${senha}`);

    try {
        const response = await fetch(API_URL, {
            headers: { "Authorization": `Basic ${token}` },
            credentials: "omit",
            mode: "cors"
        });

        if (!response.ok) {
            mostrarMensagem("Usuário ou senha inválidos.", "error");
            return;
        }

        const usuarios = await response.json();
        const usuario = usuarios.find(u => u.login === login);

        if (!usuario) {
            mostrarMensagem("Usuário não encontrado.", "error");
            return;
        }

        localStorage.setItem("token", token);
        localStorage.setItem("username", usuario.nome);
        localStorage.setItem("role", usuario.role.replace("ROLE_", "")); // ex: ROLE_ADMIN → ADMIN

        mostrarMensagem("Login realizado com sucesso!", "success");

        setTimeout(() => {
            if (usuario.role === "ROLE_ADMIN") {
                window.location.href = "admin-dashboard.html";
            } else {
                window.location.href = "user-dashboard.html";
            }
        }, 1000);
    } catch (err) {
        mostrarMensagem("Erro de conexão com o servidor.", "error");
    }
}

function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}

function mostrarMensagem(texto, tipo) {
    const div = document.getElementById("mensagem");
    div.textContent = texto;
    div.className = tipo;
    setTimeout(() => {
        div.textContent = "";
        div.className = "";
    }, 3000);
}
