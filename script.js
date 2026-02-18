
const randomNumber = Math.floor(Math.random() * 100) + 1;
let tentativas = 0;
const maxTentativas = 10;

function Chutar() {
    const userGuess = parseInt(document.getElementById('Chute').value);
    const resultElement = document.getElementById('result');
    const tentativasElement = document.getElementById('tentativasRestantes');

    if (isNaN(userGuess)) {
        resultElement.textContent = 'Por favor, insira um número válido.';
        return;
    }

    if (tentativas >= maxTentativas) {
        resultElement.textContent = `Você perdeu! O número secreto era ${randomNumber}.`;
        return;
    }
    tentativas++;
    tentativasElement.textContent = `Tentativas restantes: ${maxTentativas - tentativas}`;

    if (userGuess === randomNumber) {
        resultElement.textContent = `Parabéns! Você acertou o número em ${tentativas} tentativas!`;
    } else if (userGuess < randomNumber) {
        resultElement.textContent = 'O número secreto é maior!';
    } else {
        resultElement.textContent = 'O número secreto é menor!';
    }
}
