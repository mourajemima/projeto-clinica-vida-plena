const API_BASE_URL = "/api/medico";

function verificarAutenticacao() {
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  if (!username || !role) {
    alert("Sessão expirada. Faça login novamente.");
    window.location.href = "index.html";
    return;
  }

  if (role !== "ADMIN") {
    alert("Acesso restrito a administradores.");
    window.location.href = "user-dashboard.html";
    return;
  }

  document.getElementById("usuario-logado").innerText = `Olá, ${username} (${role})`;
}

function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

async function carregarMedicos() {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(API_BASE_URL, {
      headers: {
        "Authorization": `Basic ${token}`
      },
      credentials: "omit",
      mode: "cors"
    });

    if (!response.ok) {
      throw new Error("Erro ao buscar médicos");
    }

    const medicos = await response.json();
    const tbody = document.querySelector("#tabela-medicos tbody");
    tbody.innerHTML = "";

    medicos.forEach(medico => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${medico.id}</td>
        <td>${medico.nome}</td>
        <td>${medico.crm}</td>
        <td>${medico.especialidade}</td>
      `;
      tbody.appendChild(tr);
    });
  } catch (error) {
    console.error(error);
    alert("Erro ao carregar médicos.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  verificarAutenticacao();
  carregarMedicos();

  const form = document.getElementById("form-medico");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const crm = document.getElementById("crm").value.trim();
    const especialidade = document.getElementById("especialidade").value.trim();

    if (!nome || !crm || !especialidade) {
      alert("Preencha todos os campos.");
      return;
    }

    const medico = { nome, crm, especialidade };

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${token}`,
        },
        body: JSON.stringify(medico),
        credentials: "omit",
        mode: "cors"
      });

      if (response.ok) {
        alert("Médico cadastrado com sucesso!");
        form.reset();
        carregarMedicos();
      } else {
        const error = await response.text();
        alert("Erro ao cadastrar médico: " + error);
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao conectar com o servidor.");
    }
  });
});
