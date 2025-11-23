
const formulario = document.querySelector('#formulario');//capturar evento de submit do formulario


formulario.addEventListener('submit', function (evento) { //faz o navegador executar uma função toda vez que o formulário for enviado (ao clicar em “Enviar”).
    evento.preventDefault();/* utilizado para impedir que o navegador
     envie o formulário e recarregue a página, permitindo que você
     processe os dados primeiro.*/
    const inputPeso = evento.target.querySelector('#peso');
    const inputAltura = evento.target.querySelector('#altura');

    const peso = Number(inputPeso.value); //converteu para number
    const altura = Number(inputAltura.value); //converteu para number

    if (!peso) { //caso o peso n seja um numero 
        setResultado('Peso Inválido', false);
        return;
    }
    if (!altura) {//caso a altura n seja um numero
        setResultado('Altura Inválida', false);
        return;
    }

    const imc = getImc(peso, altura);//chama a função que calcula o imc
    const nivelImc = getNivelImc(imc);

    const msg = `Seu IMC é: ${imc} (${nivelImc}).`;

    setResultado(msg, true, nivelImc);


});

function getNivelImc(imc) {
    const nivel = ['Abaixo do peso', 'Peso normal', 'Sobrepeso',
        'Obesidade grau 1', 'Obesidade grau 2', 'obesidade grau 3'];

    if (imc >= 39.9) return nivel[5];
    if (imc >= 34.9) return nivel[4];
    if (imc >= 29.9) return nivel[3];
    if (imc >= 24.9) return nivel[2];
    if (imc >= 18.5) return nivel[1];
    if (imc < 18.5) return nivel[0];

}


function getImc(peso, altura) { //calcula o imc informado
    const imc = peso / altura ** 2;
    return imc.toFixed(2);// arredonda com 2 casas decimais
}

function criaP() { //função que cria um parágrafo
    const p = document.createElement('p');
    return p;
}

function setResultado(msg, isValid, nivelImc = '') {
    const resultado = document.querySelector('#resultado');
    resultado.innerHTML = '';// limpa antes de exibir o novo resultado

    const p = criaP();// cria um novo parágrafo

    if (!isValid) {
        p.classList.add('bad');
    } else if (nivelImc === 'Peso normal') { // Define cor de acordo com o nível do IMC
        p.classList.add('paragrafo-resultado');
    } else if (nivelImc === "Sobrepeso" || nivelImc === "Abaixo do peso") {
        p.classList.add('alerta');
    } else if (
        nivelImc === 'Obesidade grau 1' ||
        nivelImc === 'Obesidade grau 2' ||
        nivelImc === 'Obesidade grau 3'
    ) {
        p.classList.add('bad');
    }

    p.innerHTML = msg; // insere o texto
    resultado.appendChild(p); // adiciona o parágrafo na <div id="resultado">

}

