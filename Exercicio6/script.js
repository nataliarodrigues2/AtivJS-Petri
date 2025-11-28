function verPromocao() {

    // pega os valores que foram digitados
    let produto = document.getElementById("produto").value;
    let preco = Number(document.getElementById("preco").value);

    // faz os cálculos 
    let total = preco * 3;
    let desconto = preco / 2;
    let valorFinal = total - desconto;

    // mostra o resultado na tela 
    document.getElementById("resposta").innerText =
        `${produto} - Promoção: Leve 3 por R$: ${valorFinal.toFixed(2)}\nO 3º produto custa apenas R$: ${desconto.toFixed(2)}`;
}
