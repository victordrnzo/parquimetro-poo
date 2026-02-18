// 1. Referenciar os elementos do HTML 
const inValor = document.getElementById("inValor");
const btnConfirmar = document.getElementById("btnConfirmar");
const outTempo = document.getElementById("outTempo");
const outTroco = document.getElementById("outTroco");
const outMensagem = document.getElementById("outMensagem");

// 2. Criar a função que será executada ao clicar no botão
btnConfirmar.addEventListener("click", () => {
    // Limpar mensagens anteriores
    outTempo.textContent = "";
    outTroco.textContent = "";
    outMensagem.textContent = "";

    // Obter o valor inserido (convertendo para número)
    const valor = Number(inValor.value);

    // 3. Validação de valor mínimo
    if (valor < 1.00 || isNaN(valor)) {
        outMensagem.textContent = "Valor insuficiente (mínimo R$ 1,00)";
        inValor.focus();
        return;
    }

    // 4. Lógica de cálculo de tempo e troco
    let tempo;
    let troco;

    if (valor >= 3.00) {
        tempo = 120;
        troco = valor - 3.00;
    } else if (valor >= 1.75) {
        tempo = 60;
        troco = valor - 1.75;
    } else {
        tempo = 30;
        troco = valor - 1.00;
    }

    // 5. Exibir os resultados
    outTempo.textContent = `Tempo: ${tempo} min`;

    // Só exibe o troco se ele for maior que zero
    if (troco > 0) {
        outTroco.textContent = `Troco R$: ${troco.toFixed(2)}`;
    }
});