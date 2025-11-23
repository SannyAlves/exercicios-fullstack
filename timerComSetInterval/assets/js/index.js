function CriaHoraSegundos(segundos) {
    const data = new Date(segundos * 1000); // para contar em segundos e n milissegundos
    return data.toLocaleTimeString('pt-BR', {
        hour12: false,
        timeZone: 'UTC'
    });
}

const relogio = document.querySelector('.relogio');

let segundos = 0;
let timer;

function iniciaRelogio() {
    timer = setInterval(function () {
        segundos++;
        relogio.innerHTML = CriaHoraSegundos(segundos);
    }, 1000);
}

document.addEventListener('click', function (e){
     const elemento = e.target;
     if(elemento.classList.contains('zerar')){
        clearInterval(timer);
        relogio.innerHTML = '00:00:00';
        segundos = 0;
        relogio.classList.remove('pausado');

     }
     if(elemento.classList.contains('iniciar')){
        relogio.classList.remove('pausado');
        clearInterval(timer); //cancela o anterior paa n criar varios cronometros dentro 
        iniciaRelogio(); // depois inciar de novo 
        
    }
    if(elemento.classList.contains('pausar')){
        clearInterval(timer);
        relogio.classList.add('pausado');//fica vermelho o timer quando é pausado 
                
   }
});
    




