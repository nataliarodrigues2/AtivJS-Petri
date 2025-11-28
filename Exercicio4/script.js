function mostrarPromocao() {

    // pega os valores que foram digitados
    let medicamento = document.getElementById("medicamento").value;
    let preco = Number(document.getElementById("preco").value);

    // faz os cálculos 
    let total = preco * 2;
    let desconto = Math.floor(total);

    // mostra o resultado na tela 
    document.getElementById("resposta").innerText =
        `Promoção de ${medicamento}:\n\n Leve 2 por apenas R$ ${desconto.toFixed(2)}`;
}