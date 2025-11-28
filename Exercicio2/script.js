function mostrarPromocao() {

    // pega os valores que foram digitados
    let veiculo = document.getElementById("veiculo").value;
    let preco = Number(document.getElementById("preco").value);

    // calcula os valores
    let entrada = preco / 2;
    let parcelas = (preco / 2) / 12;

    // mostra o resultado na tela 
    document.getElementById("resposta").innerText =
        `| Promoção: ${veiculo} | \n\n Entrada de R$: ${entrada.toFixed(2)}\n+ 12x de R$: ${parcelas.toFixed(2)}`;
}