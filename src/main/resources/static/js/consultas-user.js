async function verificarAutenticacao() {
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

  await carregarConsultas(username);
}

async function carregarConsultas(username) {
  const token = localStorage.getItem("token");
  const corpoTabela = document.getElementById("tabela-corpo");

  try {
    const response = await fetch("/api/consulta", {
      headers: { "Authorization": `Basic ${token}` }
    });

    if (!response.ok) {
      corpoTabela.innerHTML = "<tr><td colspan='4'>Erro ao carregar consultas.</td></tr>";
      return;
    }

    const consultas = await response.json();

    const minhasConsultas = consultas.filter(c =>
      c.paciente && c.paciente.nome === username
    );

    if (minhasConsultas.length === 0) {
      corpoTabela.innerHTML = "<tr><td colspan='4'>Nenhuma consulta encontrada.</td></tr>";
      return;
    }

    corpoTabela.innerHTML = "";

    minhasConsultas.forEach(c => {
      const linha = document.createElement("tr");
      linha.innerHTML = `
        <td>${c.data}</td>
        <td>${c.hora}</td>
        <td>${c.medico ? c.medico.nome : "—"}</td>
        <td>${c.observacoes || ""}</td>
      `;
      corpoTabela.appendChild(linha);
    });

  } catch (error) {
    corpoTabela.innerHTML = "<tr><td colspan='4'>Erro de conexão com o servidor.</td></tr>";
  }
}

function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

window.onload = verificarAutenticacao;
