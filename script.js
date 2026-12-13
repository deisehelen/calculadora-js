const visor = document.getElementById('visor');
const historicoDiv = document.getElementById('historico');

function adicionar(valor) {
  if (visor.value === 'Erro') {
    visor.value = '';
  }
  visor.value += valor;
}

function limpar() {
  visor.value = '';
}

function apagar() {
  visor.value = visor.value.slice(0, -1);
}

function porcentagem() {
  try {
    if (visor.value === '' || visor.value === 'Erro') return;

    const match = visor.value.match(/^(.+?)([+\-*/])(\d+\.?\d*)$/);

    if (match) {
      const base = eval(match[1]);      // Ex: 200
      const operador = match[2];        // Ex: +
      const percentual = parseFloat(match[3]); // Ex: 10

      let valorPorcentagem;
      if (operador === '+' || operador === '-') {
        valorPorcentagem = (base * percentual) / 100;
      } else {
        valorPorcentagem = percentual / 100;
      }

      visor.value = `${match[1]}${operador}${valorPorcentagem}`;
    } else {
      
      const numero = eval(visor.value);
      visor.value = numero / 100;
    }
  } catch (erro) {
    visor.value = 'Erro';
  }
}

function adicionarAoHistorico(conta, resultado) {
  const item = document.createElement('div');
  item.classList.add('item-historico');
  item.textContent = `${conta} = ${resultado}`;
  item.title = 'Clique para usar esse resultado';

  item.onclick = function() {
    visor.value = resultado;
  };

  historicoDiv.appendChild(item);

  if (historicoDiv.children.length > 5) {
    historicoDiv.removeChild(historicoDiv.firstChild);
  }

  historicoDiv.scrollTop = historicoDiv.scrollHeight;
}

function limparHistorico() {
  historicoDiv.innerHTML = '';
}

function calcular() {
  try {
    if (visor.value === '') return;

    const expressaoOriginal = visor.value;
    const resultado = eval(expressaoOriginal);

    if (!isFinite(resultado)) {
      visor.value = 'Erro';
    } else {

      if (expressaoOriginal !== String(resultado)) {
        adicionarAoHistorico(expressaoOriginal, resultado);
      }
      visor.value = resultado;
    }
  } catch (erro) {
    visor.value = 'Erro';
  }
}

document.addEventListener('keydown', function(evento) {
  const tecla = evento.key;
  const teclasPermitidas = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', '*', '/'];

  if (teclasPermitidas.includes(tecla)) {
    adicionar(tecla);
  } else if (tecla === ',') {
    adicionar('.');
  } else if (tecla === '%') {
    porcentagem();
  } else if (tecla === 'Enter' || tecla === '=') {
    evento.preventDefault();
    calcular();
  } else if (tecla === 'Backspace') {
    apagar();
  } else if (tecla === 'Escape' || tecla === 'Delete') {
    limpar();
  }
});
