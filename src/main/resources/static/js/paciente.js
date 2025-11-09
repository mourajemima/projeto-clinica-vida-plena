const API_BASE_URL = "/api/paciente";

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

async function carregarPacientes() {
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
      throw new Error("Erro ao buscar pacientes");
    }

    const pacientes = await response.json();
    const tbody = document.querySelector("#tabela-pacientes tbody");
    tbody.innerHTML = "";

    pacientes.forEach(paciente => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${paciente.id}</td>
        <td>${paciente.nome}</td>
        <td>${paciente.cpf}</td>
        <td>${paciente.telefone}</td>
        <td>${paciente.email}</td>
      `;
      tbody.appendChild(tr);
    });
  } catch (error) {
    console.error(error);
    alert("Erro ao carregar pacientes.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  verificarAutenticacao();
  carregarPacientes();

  const form = document.getElementById("form-paciente");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!nome || !cpf || !telefone || !email) {
      alert("Preencha todos os campos.");
      return;
    }

    const paciente = { nome, cpf, telefone, email };

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${token}`,
        },
        body: JSON.stringify(paciente),
        credentials: "omit",
        mode: "cors"
      });

      if (response.ok) {
        alert("Paciente cadastrado com sucesso!");
        form.reset();
        carregarPacientes();
      } else {
        const error = await response.text();
        alert("Erro ao cadastrar paciente: " + error);
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao conectar com o servidor.");
    }
  });
});
