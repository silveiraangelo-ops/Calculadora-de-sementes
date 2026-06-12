document.getElementById('btnCalcular').addEventListener('click', function() {
    // Pegando os valores digitados pelo usuário
    const area = parseFloat(document.getElementById('area').value);
    const spacing = parseFloat(document.getElementById('spacing').value);
    
    // Validação simples para garantir que os campos foram preenchidos corretamente
    if (isNaN(area) || isNaN(spacing) || area <= 0 || spacing <= 0) {
        alert("Por favor, insira valores válidos maiores que zero!");
        return;
    }

    // Lógica do cálculo: 
    // Área ocupada por uma única planta = espaçamento * espaçamento
    const areaPorPlanta = spacing * spacing;
    
    // Total de sementes = Área total dividida pela área de cada planta
    const totalSementes = Math.floor(area / areaPorPlanta);

    // Selecionando a div de resultado e alterando o texto
    const resultadoDiv = document.getElementById('resultado');
    const textoResultado = document.getElementById('totalSementes');

    textoResultado.innerHTML = `Você vai precisar de aproximadamente: <span>${totalSementes.toLocaleString('pt-BR')}</span> sementes.`;
    
    // Mostra a div de resultado removendo a classe 'hidden'
    resultadoDiv.classList.remove('hidden');
});
