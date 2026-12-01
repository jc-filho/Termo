# Como funciona o TermoByte

O jogo (nome: **TermoByte**) tem duas páginas e três arquivos principais. Cada um tem um trabalho diferente:

| Arquivo | Linguagem | O que faz |
|---|---|---|
| `index.html` | HTML | **Página inicial**: logo, como jogar e sobre o projeto |
| `jogo.html` | HTML | Página do **jogo** (tabuleiro, mensagem, botão de reiniciar) |
| `estilo.css` | CSS | Cuida da **aparência** (cores, tamanhos, grade) |
| `script.js` | JavaScript | Cuida da **lógica** (as regras do jogo) |

Uma comparação: o HTML é o esqueleto, o CSS é a roupa e o JavaScript é o cérebro.

## 1. O HTML (`jogo.html`)

A página do jogo tem apenas quatro coisas (a `index.html` é só a página de apresentação, com texto e um botão que leva até o jogo):

- `<h1>`: o título do jogo.
- `<div id="tabuleiro">`: uma caixa **vazia**. O JavaScript vai encher ela de quadradinhos.
- `<p id="mensagem">`: onde aparecem os avisos ("Faltam letras!", "Você acertou!").
- `<link>` e `<script>`: ligam os outros dois arquivos à página.

O `id` é como um nome. É por ele que o CSS e o JavaScript encontram cada elemento.

## 2. O CSS (`estilo.css`)

- **`display: grid` com `repeat(5, 60px)`**: organiza os quadradinhos em 5 colunas. A cada 5 quadrados, a grade pula para a linha de baixo.
- **`.quadrado`**: define o tamanho, a borda e a fonte de cada quadradinho.
- **`.certa`, `.lugar`, `.errada`**: são as três cores do resultado. O CSS só *guarda* as cores. Quem decide qual usar é o JavaScript.

## 3. O JavaScript (`script.js`)

O arquivo é dividido em partes, e cada parte é uma **função** com uma tarefa só.

### Parte 1: os dados do jogo
Variáveis que guardam o que está acontecendo:

- `palavraSecreta`: sorteada da lista com `Math.random()`.
- `linha`: em qual das 6 linhas estamos.
- `coluna`: em qual das 5 letras estamos.
- `fim`: diz se o jogo já acabou (`true` ou `false`).

### Função `criarTabuleiro()`
Usa um `for` que repete 30 vezes (6 linhas × 5 colunas). Em cada volta, cria uma `<div>`, dá a ela a classe `quadrado` e coloca dentro do tabuleiro.

### Função `pegarQuadrado(l, c)`
Encontra um quadradinho pela linha e pela coluna. Os quadrados ficam numa fila de 0 a 29, então a conta é:

> posição = linha × 5 + coluna

Exemplo: linha 1, coluna 2 → 1 × 5 + 2 = quadrado número 7.

### Função `escreverLetra(letra)`
Coloca a letra no quadrado atual e avança a `coluna`. Se a linha já tem 5 letras, não faz nada.

### Função `apagarLetra()`
Volta uma `coluna` e limpa o texto do quadrado. Se a linha estiver vazia, não faz nada.

### Função `pintarLinha(palpite)`
É a **regra principal** do jogo. Para cada letra do palpite, ela pergunta:

1. A letra é igual à da mesma posição na palavra secreta? → **verde**
2. Se não, a letra existe em algum lugar da palavra secreta? → **amarelo**
3. Se não → **cinza**

Isso é um `if / else if / else`.

### Função `enviarPalpite()`
Roda quando o jogador aperta **Enter**:

1. Confere se a linha tem 5 letras.
2. Junta as letras dos 5 quadrados para formar o palpite.
3. Chama `pintarLinha()` e `verificarFim()`.
4. Passa para a próxima linha (`linha++` e `coluna = 0`).

### Função `verificarFim(palpite)`
Se o palpite é igual à palavra secreta, o jogador ganhou. Se era a última linha, perdeu. Nos dois casos, `fim` vira `true`.

### Função `aoApertarTecla(evento)`
Roda **toda vez** que uma tecla é apertada. Olha qual foi a tecla e decide:

- `Enter` → `enviarPalpite()`
- `Backspace` → `apagarLetra()`
- uma letra de A a Z → `escreverLetra()`

### Começando o jogo
As duas últimas linhas do arquivo ligam tudo:

```js
criarTabuleiro();                                  // monta o tabuleiro
document.addEventListener("keydown", aoApertarTecla); // começa a ouvir o teclado
```

## Resumo do caminho de uma letra

1. O jogador aperta uma tecla → `aoApertarTecla`
2. Ela é uma letra → `escreverLetra` coloca no quadrado
3. O jogador aperta Enter → `enviarPalpite`
4. As cores aparecem → `pintarLinha`
5. O jogo vê se acabou → `verificarFim`

## Desafios para a turma

- Trocar as cores no CSS.
- Acrescentar mais palavras na lista.
- Mudar o número de tentativas.
- Fazer a mensagem de vitória ficar verde.
- Avançado: tratar letras repetidas na palavra (hoje duas letras iguais podem ficar amarelas).
