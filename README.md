# 🟩 TermoByte

Jogo de adivinhar palavras inspirado no Termo/Wordle, feito com **HTML, CSS e JavaScript**. Projeto da AV2 de **Algoritmos e Estruturas de Dados I** · Engenharia de Software · UniCatólica RN · 2026.2.

## 🎯 Problema que resolve

O computador sorteia uma palavra secreta de 5 letras e o jogador tem 6 tentativas para descobri-la. A cada palpite, as cores mostram o quão perto ele está. O jogo mostra, na prática, como um programa recebe dados, toma decisões e repete tarefas.

## 🕹️ Como jogar

1. Digite as letras no teclado.
2. **Backspace** apaga e **Enter** envia o palpite.
3. Depois de cada tentativa, as cores indicam:
   - 🟩 **Verde:** letra certa no lugar certo.
   - 🟨 **Amarelo:** a letra existe na palavra, mas em outro lugar.
   - ⬛ **Cinza:** a letra não existe na palavra.

## ⚙️ Fundamentos da disciplina

| Fundamento | No jogo |
|---|---|
| Entrada de dados | As teclas que o jogador aperta |
| Saída de dados | Letras, cores e mensagens na tela |
| Condicionais (`if`) | Definir se a letra é verde, amarela ou cinza; se o jogador ganhou ou perdeu |
| Laços (`for`) | Criar os 30 quadrados e conferir as 5 letras de cada palpite |

## 📁 Estrutura do projeto

| Arquivo | Função |
|---|---|
| `index.html` | Página inicial (como jogar e sobre o projeto) |
| `jogo.html` | Página do jogo |
| `estilo.css` | Aparência (cores, grade, botões) |
| `script.js` | Lógica e regras do jogo |
| `logo.svg` | Logo do projeto |
| `artigo.md` | Explicação detalhada de como o código funciona |

## ▶️ Como executar

Não precisa instalar nada. Baixe o projeto e abra o arquivo `index.html` no navegador, ou acesse a versão online: **[link do GitHub Pages aqui]**.

## ⚠️ Limitação conhecida

Palavras com letras repetidas podem gerar mais de um amarelo para a mesma letra. Esse caso ainda não é tratado.

## 👥 Integrantes

- Gabriel Lenardy de Oliveira Carvalho
- Jose Clementino Dantas Filho
- Enzo Makenzy de Queiroz Bezerra
