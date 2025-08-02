let acertos = 0;
let erros = 0;

function atualizarPlacar() {
  document.getElementById('acertos').textContent = acertos;
  document.getElementById('erros').textContent = erros;
}

function limparClasses(numero) {
  const ids = ['a','b','c','d'].map(letra => letra + numero);
  ids.forEach(id => {
    const btn = document.getElementById(id);
    btn.classList.remove('correct', 'wrong', 'disabled');
    btn.disabled = false;
  });
  document.getElementById('resp' + numero).textContent = "";
}

function desabilitarBotoes(numero) {
  const ids = ['a','b','c','d'].map(letra => letra + numero);
  ids.forEach(id => {
    const btn = document.getElementById(id);
    btn.disabled = true;
    btn.classList.add('disabled');
  });
}

// Pergunta 1
function vperg1(botao, opcao) {
  limparClasses('1');
  if (opcao === 'c1') {
    acertos++;
    botao.classList.add('correct');
    document.getElementById('resp1').textContent = "✅ Parabéns, você acertou!";
  } else {
    erros++;
    botao.classList.add('wrong');
    document.getElementById('c1').classList.add('correct');
    document.getElementById('resp1').textContent = "❌ Ops, você errou!";
  }
  desabilitarBotoes('1');
  atualizarPlacar();
}

function limpar1() {
  limparClasses('1');
}

// Pergunta 2
function vperg2(botao, opcao) {
  limparClasses('2');
  if (opcao === 'b2') {
    acertos++;
    botao.classList.add('correct');
    document.getElementById('resp2').textContent = "✅ Parabéns, você acertou!";
  } else {
    erros++;
    botao.classList.add('wrong');
    document.getElementById('b2').classList.add('correct');
    document.getElementById('resp2').textContent = "❌ Ops, você errou!";
  }
  desabilitarBotoes('2');
  atualizarPlacar();
}

function limpar2() {
  limparClasses('2');
}

// Pergunta 3
function vperg3(botao, opcao) {
  limparClasses('3');
  if (opcao === 'a3') {
    acertos++;
    botao.classList.add('correct');
    document.getElementById('resp3').textContent = "✅ Parabéns, você acertou!";
  } else {
    erros++;
    botao.classList.add('wrong');
    document.getElementById('a3').classList.add('correct');
    document.getElementById('resp3').textContent = "❌ Ops, você errou!";
  }
  desabilitarBotoes('3');
  atualizarPlacar();
}

function limpar3() {
  limparClasses('3');
}

// Resetar tudo - reseta quiz e placar
document.getElementById('resetarTudo').addEventListener('click', () => {
  limpar1();
  limpar2();
  limpar3();
  acertos = 0;
  erros = 0;
  atualizarPlacar();
});
