const API_BASE_URL = "/api";
const form = document.getElementById("form-consulta");
const tabela = document.getElementById("tabela-consultas");
const medicoSelect = document.getElementById("medico");
const pacienteSelect = document.getElementById("paciente");

async function carregarMedicos() {
  try {
    const resp = await fetch(`${API_BASE_URL}/medico`);
    const medicos = await resp.json();
    medicoSelect.innerHTML = "<option value=''>Selecione</option>";
    medicos.forEach(m => {
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = m.nome;
      medicoSelect.appendChild(opt);
    });
  } catch (err) {
    alert("Erro ao carregar médicos.");
  }
}

async function carregarPacientes() {
  try {
    const resp = await fetch(`${API_BASE_URL}/paciente`);
    const pacientes = await resp.json();
    pacienteSelect.innerHTML = "<option value=''>Selecione</option>";
    pacientes.forEach(p => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.nome;
      pacienteSelect.appendChild(opt);
    });
  } catch (err) {
    alert("Erro ao carregar pacientes.");
  }
}

async function carregarConsultas() {
  try {
    const resp = await fetch(`${API_BASE_URL}/consulta`);
    const consultas = await resp.json();

    tabela.innerHTML = "";
    consultas.forEach(c => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${c.id}</td>
        <td>${c.medico?.nome || "—"}</td>
        <td>${c.paciente?.nome || "—"}</td>
        <td>${c.data}</td>
        <td>${c.hora}</td>
        <td>${c.observacoes || "—"}</td>
      `;
      tabela.appendChild(tr);
    });
  } catch (err) {
    alert("Erro ao carregar consultas.");
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const medicoId = medicoSelect.value;
  const pacienteId = pacienteSelect.value;
  const data = document.getElementById("data").value;
  const hora = document.getElementById("hora").value;
  const observacoes = document.getElementById("observacoes").value;

  if (!medicoId || !pacienteId || !data || !hora) {
    alert("Preencha todos os campos obrigatórios!");
    return;
  }

  try {
    const url = `${API_BASE_URL}/consulta?medicoId=${medicoId}&pacienteId=${pacienteId}&data=${data}&hora=${hora}&observacoes=${encodeURIComponent(observacoes)}`;
    const resp = await fetch(url, { method: "POST" });

    if (resp.ok) {
      alert("Consulta cadastrada com sucesso!");
      form.reset();
      carregarConsultas();
    } else {
      const erro = await resp.text();
      alert("Erro ao cadastrar consulta: " + erro);
    }
  } catch (err) {
    alert("Falha ao conectar com o servidor.");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  carregarMedicos();
  carregarPacientes();
  carregarConsultas();
});
