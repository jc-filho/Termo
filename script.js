/* =========================================================
   TERMOBYTE - lógica do jogo
   Onde estão os fundamentos da disciplina:
   - ENTRADA de dados: teclado (função aoApertarTecla)
   - SAÍDA de dados:   letras, cores e mensagens na tela
   - CONDICIONAIS:     if / else if / else (pintarLinha, verificarFim, aoApertarTecla)
   - LAÇOS:            for (criarTabuleiro, pintarLinha, enviarPalpite)
   ========================================================= */

/* =========================================================
   1) DADOS DO JOGO (as "variáveis" que guardam o estado)
   ========================================================= */

// Palavras possíveis (todas com 5 letras, sem acento)
const palavras = ["gatos", "campo", "sonho", "verde", "festa", "livro", "praia", "tempo"];

// Sorteia uma palavra secreta
const palavraSecreta = palavras[Math.floor(Math.random() * palavras.length)];

let linha = 0;    // linha atual (0 a 5)
let coluna = 0;   // posição da próxima letra na linha (0 a 5)
let fim = false;  // vira true quando o jogo termina

// Guardamos os elementos da página que vamos usar
const tabuleiro = document.getElementById("tabuleiro");
const mensagem = document.getElementById("mensagem");


/* =========================================================
   2) CRIAR O TABULEIRO
   Cria 30 quadradinhos (6 linhas x 5 colunas)
   ========================================================= */
function criarTabuleiro() {
  for (let i = 0; i < 30; i++) {
    const quadrado = document.createElement("div"); // cria uma <div>
    quadrado.className = "quadrado";                // aplica o estilo do CSS
    tabuleiro.appendChild(quadrado);                // coloca no tabuleiro
  }
}


/* =========================================================
   3) PEGAR UM QUADRADO
   A linha 0 usa os quadrados 0 a 4, a linha 1 usa 5 a 9...
   Por isso a conta é: linha * 5 + coluna
   ========================================================= */
function pegarQuadrado(l, c) {
  return tabuleiro.children[l * 5 + c];
}


/* =========================================================
   4) ESCREVER UMA LETRA no quadrado atual
   ========================================================= */
function escreverLetra(letra) {
  if (coluna < 5) {                                  // só se a linha não estiver cheia
    pegarQuadrado(linha, coluna).textContent = letra;
    coluna++;                                        // anda para o próximo quadrado
  }
}


/* =========================================================
   5) APAGAR A ÚLTIMA LETRA
   ========================================================= */
function apagarLetra() {
  if (coluna > 0) {                                  // só se tiver algo para apagar
    coluna--;                                        // volta um quadrado
    pegarQuadrado(linha, coluna).textContent = "";   // limpa o texto
  }
}


/* =========================================================
   6) PINTAR A LINHA
   Compara cada letra do palpite com a palavra secreta
   ========================================================= */
function pintarLinha(palpite) {
  for (let i = 0; i < 5; i++) {
    const quadrado = pegarQuadrado(linha, i);

    if (palpite[i] === palavraSecreta[i]) {
      quadrado.classList.add("certa");               // verde
    } else if (palavraSecreta.includes(palpite[i])) {
      quadrado.classList.add("lugar");               // amarelo
    } else {
      quadrado.classList.add("errada");              // cinza
    }
  }
}


/* =========================================================
   7) ENVIAR O PALPITE (tecla Enter)
   ========================================================= */
function enviarPalpite() {
  // Precisa ter as 5 letras
  if (coluna < 5) {
    mensagem.textContent = "Faltam letras!";
    return;
  }
  mensagem.textContent = "";

  // Monta a palavra juntando as letras dos 5 quadrados
  let palpite = "";
  for (let i = 0; i < 5; i++) {
    palpite += pegarQuadrado(linha, i).textContent.toLowerCase(); // minúscula, igual à palavra secreta
  }

  pintarLinha(palpite);
  verificarFim(palpite);

  // Vai para a próxima linha
  linha++;
  coluna = 0;
}


/* =========================================================
   8) VERIFICAR SE GANHOU OU PERDEU
   ========================================================= */
function verificarFim(palpite) {
  if (palpite === palavraSecreta) {
    mensagem.textContent = "🎉 Você acertou!";
    fim = true;
  } else if (linha === 5) {                          // era a última linha
    mensagem.textContent = "Fim! A palavra era " + palavraSecreta.toUpperCase();
    fim = true;
  }
}


/* =========================================================
   9) OUVIR O TECLADO
   Decide o que fazer a cada tecla apertada
   ========================================================= */
function aoApertarTecla(evento) {
  if (fim) return;                                   // jogo acabou: ignora o teclado

  const tecla = evento.key.toLowerCase();            // ex.: "a", "enter", "backspace"

  if (tecla === "enter") {
    enviarPalpite();
  } else if (tecla === "backspace") {
    apagarLetra();
  } else if (tecla.length === 1 && tecla >= "a" && tecla <= "z") {
    escreverLetra(tecla.toUpperCase());              // mostra em maiúscula (só letras de A a Z)
  }
}


/* =========================================================
   10) COMEÇAR O JOGO
   ========================================================= */
criarTabuleiro();
document.addEventListener("keydown", aoApertarTecla);
