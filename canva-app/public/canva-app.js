CanvaAppsSDK.initialize(() => {
  return {
    render: (element) => {
      element.innerHTML = `
        <div style="font-family:sans-serif;padding:20px">
          <h2>👋 Olá! Vamos testar seu app Canva!</h2>
          <p>Clique abaixo para gerar um preview de carrossel.</p>
          <button id="gerarBtn" style="padding:10px 20px;cursor:pointer">Gerar Carrossel</button>
          <div id="preview" style="margin-top:15px"></div>
        </div>
      `;

      document.getElementById("gerarBtn").onclick = async () => {
        document.getElementById("preview").innerHTML = `
          <strong>Slides gerados com sucesso!</strong><br>
          Slide 1: Como a IA pode transformar conteúdo.<br>
          Slide 2: Passos para gerar resumos incríveis.
        `;
      };
    }
  };
});
