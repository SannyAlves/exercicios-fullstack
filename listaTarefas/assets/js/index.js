const inputTarefa = document.querySelector('.input-tarefa');
const btnTarefa = document.querySelector('.btn-tarefa');
const tarefas = document.querySelector('.tarefas');

function criaLi() {
    const li = document.createElement('li');//cria uma lista
    return li;
}
// ENTER funcionando com keydown > pressionar a tecla enter
inputTarefa.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        if (!inputTarefa.value) return; //caso n tenha nd digitado, fazer nada
        criaTarefa(inputTarefa.value);//pega o q foi digitado e coloca na função criaTarefa
        limpaInput();
    }
}); 

function limpaInput(){
    inputTarefa.value = '';
    inputTarefa.focus(); //para manter o cursor dentro da caixa

}

function criaBotaoApagar(li){
    li.innerText += ' ';
    const botaoApagar = document.createElement('button');
    botaoApagar.innerText = 'Apagar';
    botaoApagar.setAttribute('class', 'apagar'); //criou uma classe para o botao apagar
    botaoApagar.setAttribute('title', 'Apagar esta tarefa'); //criou uma classe para o botao apagar
    li.appendChild(botaoApagar);
}

function criaTarefa(textoInput) {
    const li = criaLi();
    li.innerText = textoInput;
    tarefas.appendChild(li);//coloca no corpo da tela o que foi digitado
    limpaInput();
    criaBotaoApagar(li);
    salvarTarefas();
}

btnTarefa.addEventListener('click', function () {
    if (!inputTarefa.value) return; //caso n tenha nd digitado, fazer nada
    criaTarefa(inputTarefa.value);//pega o q foi digitado e coloca na função criaTarefa

});

document.addEventListener('click', function(e){
    const el = e.target;

    if (el.classList.contains('apagar')){
        el.parentElement.remove();//remove a tarefa se clicado no botão apagar
        salvarTarefas();
    }
});

///armazenando em um array as tarefas ecritas
function salvarTarefas(){
    const liTarefas = tarefas.querySelectorAll('li');
    const listaDeTarefas = [];

    for (let tarefa of liTarefas){
       let tarefaTexto = tarefa.innerText;
       tarefaTexto = tarefaTexto.replace('Apagar', '').trim();// substitui a plavara apagar por nada
       listaDeTarefas.push(tarefaTexto);
    }

    const tarefasJASON = JSON.stringify(listaDeTarefas);
    localStorage.setItem('tarefas', tarefasJASON);
}

//Carregar tarefas salvas ao abrir a página
function adicionaTarefasSalvas(){
    const tarefas = localStorage.getItem('tarefas');
    const listaDeTarefas = JSON.parse(tarefas);
    console.log(listaDeTarefas);

    for (let tarefa of listaDeTarefas){
        criaTarefa(tarefa);
    }
}

adicionaTarefasSalvas();