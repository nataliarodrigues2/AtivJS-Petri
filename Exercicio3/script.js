function calcularPreco() {

    // pega os valores que foram digitados
    let quilo = Number(document.getElementById("quilo").value);
    let consumo = Number(document.getElementById("consumo").value);

    // faz o cálculo
    let valor = (quilo / 1000) * consumo;

    // mostra o resultado na tela 
    document.getElementById("resposta").innerText =
        `Valor a pagar R$: ${valor.toFixed(2)}`;
}