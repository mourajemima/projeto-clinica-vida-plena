function verificarAutenticacao() {
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  if (!username || !role) {
    alert("Sessão expirada. Faça login novamente.");
    window.location.href = "index.html";
    return;
  }

  if (role !== "USER") {
    alert("Acesso restrito a usuários.");
    window.location.href = "admin-dashboard.html";
    return;
  }

  document.getElementById("usuario-logado").innerText = `Olá, ${username} (${role})`;
}

function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

window.onload = verificarAutenticacao;
