// ROTA 1: Consulta de CEP via BrasilAPI
// 1. Rota de CEP via BrasilAPI
async function buscarCEP() {
    const cep = document.getElementById('cep-input').value.replace(/\D/g, '');
    const resultadoDiv = document.getElementById('cep-resultado');
    
    if (!cep) return alert("Por favor, digite o CEP!");
    resultadoDiv.innerHTML = "<i class='fa-solid fa-spinner fa-spin'></i> Buscando dados...";

    try {
        const response = await fetch(`https://brasilapi.com.br/api/cep/v1/${cep}`);
        if (!response.ok) throw new Error("CEP não encontrado ou inválido.");
        const data = await response.json();
        
        resultadoDiv.innerHTML = `
            📍 <b>Cidade/UF:</b> ${data.city} - ${data.state}<br>
            🏠 <b>Bairro:</b> ${data.neighborhood || 'Não informado'}<br>
            🛣️ <b>Logradouro:</b> ${data.street || 'Não informado'}
        `;
    } catch (error) {
        resultadoDiv.innerHTML = `<span style="color:#ef4444;"><i class="fa-solid fa-triangle-exclamation"></i> ${error.message}</span>`;
    }
}

// 2. Rota de Bancos via BrasilAPI
async function buscarBanco() {
    const codigo = document.getElementById('banco-input').value;
    const resultadoDiv = document.getElementById('banco-resultado');
    
    if (!codigo) return alert("Por favor, informe o código do banco!");
    resultadoDiv.innerHTML = "<i class='fa-solid fa-spinner fa-spin'></i> Verificando código...";

    try {
        const response = await fetch(`https://brasilapi.com.br/api/banks/v1/${codigo}`);
        if (!response.ok) throw new Error("Banco não cadastrado no sistema.");
        const data = await response.json();
        
        resultadoDiv.innerHTML = `
            🏦 <b>Nome:</b> ${data.name}<br>
            📄 <b>Razão Social:</b> ${data.fullName}<br>
            🆔 <b>ISPB:</b> ${data.ispb}
        `;
    } catch (error) {
        resultadoDiv.innerHTML = `<span style="color:#ef4444;"><i class="fa-solid fa-triangle-exclamation"></i> ${error.message}</span>`;
    }
}

// 3. Rota de Feriados via BrasilAPI
async function buscarFeriados() {
    const ano = document.getElementById('ano-input').value;
    const resultadoDiv = document.getElementById('feriados-resultado');
    
    if (!ano) return alert("Por favor, informe o ano!");
    resultadoDiv.innerHTML = "<i class='fa-solid fa-spinner fa-spin'></i> Carregando calendário...";

    try {
        const response = await fetch(`https://brasilapi.com.br/api/feriados/v1/${ano}`);
        if (!response.ok) throw new Error("Erro ao coletar lista de feriados.");
        const data = await response.json();
        
        // Pega os 3 primeiros feriados encontrados no respectivo ano
        let htmlContent = `<b>Próximos Feriados em ${ano}:</b><br>`;
        data.slice(0, 3).forEach(feriado => {
            const dataFormatada = feriado.date.split('-').reverse().join('/');
            htmlContent += `📅 ${dataFormatada} - ${feriado.name}<br>`;
        });
        resultadoDiv.innerHTML = htmlContent;
    } catch (error) {
        resultadoDiv.innerHTML = `<span style="color:#ef4444;"><i class="fa-solid fa-triangle-exclamation"></i> ${error.message}</span>`;
    }
}