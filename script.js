document.getElementById('gerar').addEventListener('click', function () {
    const quantidadeInput = document.getElementById('numeros');
    const quantidade = parseInt(quantidadeInput.value);

    if (quantidade < 6 || quantidade > 20) {
        alert('Por favor, insira uma quantidade de números entre 6 e 20.');
        return;
    }

    const mega = gerarNumeros(quantidade);
    exibirNumeros(mega);
});

function gerarNumeros(quantidade) {
    const numeros = new Set();
    while (numeros.size < quantidade) {
        const numeroSorteado = Math.floor(Math.random() * 60) + 1;
        numeros.add(numeroSorteado);
    }
    return Array.from(numeros).sort((a, b) => a - b);
}

function exibirNumeros(numeros) {
    const container = document.getElementById('numeros-sorteados');
    container.innerHTML = ''; 
    numeros.forEach(numero => {
        const div = document.createElement('div');
        div.className = 'numero';
        div.textContent = numero.toString().padStart(2, '0');
        container.appendChild(div);
    });
}
