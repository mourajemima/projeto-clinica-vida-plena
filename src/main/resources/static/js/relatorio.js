const API_RELATORIO_URL = "/api/relatorio/consultas";

document.getElementById("btn-gerar").addEventListener("click", async () => {
  try {
    const response = await fetch(API_RELATORIO_URL, {
      method: "GET",
      headers: {
        "Accept": "application/pdf"
      }
    });

    if (!response.ok) {
      throw new Error("Erro ao gerar o relatório.");
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    window.open(url, "_blank");
  } catch (error) {
    console.error(error);
    alert("Não foi possível gerar o relatório de consultas.");
  }
});
