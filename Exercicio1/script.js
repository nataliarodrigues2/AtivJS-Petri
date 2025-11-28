function converterTempo() {

    // pega os valores que foram digitados
    let titulo = document.getElementById("titulo").value;
    let duracao = Number(document.getElementById("duracao").value);

    // calcula as horas e minutos 
    let horas = Math.floor(duracao / 60);
    let minutos = duracao % 60;

    // mostra o resultado na tela 
    document.getElementById("resposta").innerText =
        `${titulo} | ${horas} hora(s) e ${minutos} minuto(s)`;
}