var listaNumerosSorteados = [];
var numeroSecreto = gerarNumeroSecreto();
var tentativas = 1;

function exibirNaTela(tag,texto){
  var campo = document.querySelector(tag);
  campo.innerHTML = texto; 
}
exibirNaTela('h1','Bem vindo ao jogo!');
exibirNaTela('p','realize um chute de numeros entre 1 e 10!');

function gerarNumeroSecreto(){
  var numeroEscolhido = Number.parseInt(Math.random() * 10 + 1);
  console.log(listaNumerosSorteados)
  console.log(listaNumerosSorteados[listaNumerosSorteados.length - 1]);
  if(listaNumerosSorteados.includes(numeroEscolhido)){
    return gerarNumeroSecreto();
  }else{
    listaNumerosSorteados.push(numeroEscolhido);
    return numeroEscolhido;
  }
  
}

function limparCampo(){
  var chute = document.querySelector('input');
  chute.value = '';
}

function exibirMensagemInit(){
  exibirNaTela('h1','Bem vindo ao jogo!');
  exibirNaTela('p','realize um chute de numeros entre 1 e 10!');
}

function reiniciarJogo(){
  numeroSecreto = gerarNumeroSecreto();
  limparCampo();
  tentativas = 1;
  exibirMensagemInit();
  document.getElementById('reiniciar').setAttribute('disabled', true);
}

function verificarChute() {
  console.log(numeroSecreto);
  var chute = document.querySelector('input').value;
  var palavraTentativa = tentativas == 1? 'vez':'vezes';
  var mensagemTentativa = `Você tentou ${tentativas} ${palavraTentativa}!`;
  if(chute == numeroSecreto){
    exibirNaTela('h1','Parabéns! Você acertou!');
    exibirNaTela('p', mensagemTentativa);
    document.getElementById('reiniciar').removeAttribute('disabled');
  }else if(chute < numeroSecreto){
    exibirNaTela('h1','Você está quase lá!');
    exibirNaTela('p', 'o número é maior que o chute. ' + mensagemTentativa);
  }else{
    exibirNaTela('h1','Você está quase lá!');
    exibirNaTela('p','o número é menor que o chute. ' + mensagemTentativa);
  } tentativas++;
  limparCampo();
}









