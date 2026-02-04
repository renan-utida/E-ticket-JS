

function comprar(){
    let tipoIngresso = document.getElementById('tipo-ingresso').value;
    let quantidade = parseInt(document.getElementById('qtd').value);

    if (quantidade <= 0){
        alert('Por favor, indique um valor positivo!');
        document.getElementById('qtd').value = '';
        return;
    }

    if (tipoIngresso == 'pista'){
        comprarPista(quantidade);
    } else if (tipoIngresso == 'superior'){
        comprarSuperior(quantidade);
    } else {
        comprarInferior(quantidade)
    }

    document.getElementById('qtd').value = '';
}

function comprarPista(qtd){
    let quantidadePista = parseInt(document.getElementById('qtd-pista').textContent);
    if (qtd <= quantidadePista){
        alert('Compra realizada com sucesso!');
        quantidadePista = quantidadePista - qtd;
        document.getElementById('qtd-pista').textContent = quantidadePista;
    } else {
        alert('Quantidade indisponível para tipo pista');
    }
}

function comprarSuperior(qtd){
    let quantidadeSuperior = parseInt(document.getElementById('qtd-superior').textContent);
    if (qtd <= quantidadeSuperior){
        alert('Compra realizada com sucesso!');
        quantidadeSuperior = quantidadeSuperior - qtd;
        document.getElementById('qtd-superior').textContent = quantidadeSuperior;
    } else {
        alert('Quantidade indisponível para tipo superior');
    }
}

function comprarInferior(qtd){
    let quantidadeInferior = parseInt(document.getElementById('qtd-inferior').textContent);
    if (qtd <= quantidadeInferior){
        alert('Compra realizada com sucesso!');
        quantidadeInferior = quantidadeInferior - qtd;
        document.getElementById('qtd-inferior').textContent = quantidadeInferior;
    } else {
        alert('Quantidade indisponível para tipo superior');
    }
}