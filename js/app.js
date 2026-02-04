

function comprar(){
    let tipoIngresso = document.getElementById('tipo-ingresso').value;
    let quantidade = document.getElementById('qtd').value;

    if (tipo == 'pista'){
        comprarPista(quantidade);
    } else if (tipo == 'superior'){

    } else {

    }
    
    
    let quantidadeSuperior = document.getElementById('qtd-superior').value;
    let quantidadeInferior = document.getElementById('qtd-inferior').value;
}

function comprarPista(qtd){
    let quantidadePista = document.getElementById('qtd-pista').value;
    if (qtd < quantidadePista){
        return quantidadePista - qtd;
    } else {
        alert('Não há ingressos disponíveis para essa quantidade');
    }
}

function comprarSuperior(qtd){
    let quantidadeSuperior = document.getElementById('qtd-superior').value;
    if (qtd < quantidadeSuperior){
        return quantidadeSuperior - qtd;
    } else {
        alert('Não há ingressos disponíveis para essa quantidade');
    }
}

function comprarInferior(qtd){
    let quantidadeInferior = document.getElementById('qtd-inferior').value;
    if (qtd < quantidadeInferior){
        return quantidadeInferior - qtd;
    } else {
        alert('Não há ingressos disponíveis para essa quantidade');
    }
}