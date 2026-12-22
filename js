// SKINCONNECT — navegação e interações

const homePage = document.getElementById('homePage');
const appPage = document.getElementById('appPage');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const message = document.getElementById('message');
const toast = document.getElementById('toast');

// MOSTRAR MENSAGENS

function showMessage(text, type = 'error') {
message.textContent = text;
message.className = form-message ${type === 'success' ? 'success' : ''};
}

function clearMessage() {
message.textContent = '';
message.className = 'form-message';
}

// ALTERNAR LOGIN E CADASTRO

function showLogin() {
loginForm.classList.remove('hidden');
registerForm.classList.add('hidden');

document.getElementById('loginTab').classList.add('active');
document.getElementById('registerTab').classList.remove('active');

document.getElementById('formTitle').textContent = 'Acesse sua conta';
document.getElementById('formSubtitle').textContent =
    'Entre para explorar conteúdos e informações de cuidado.';

clearMessage();
}

function showRegister() {
loginForm.classList.add('hidden');
registerForm.classList.remove('hidden');

document.getElementById('registerTab').classList.add('active');
document.getElementById('loginTab').classList.remove('active');

document.getElementById('formTitle').textContent = 'Crie sua conta';
document.getElementById('formSubtitle').textContent =
    'É rápido! Preencha os dados para continuar.';

clearMessage();
}

// ENTRAR NO SITE

function enterApp(name) {
homePage.classList.remove('active');
appPage.classList.add('active');

document.getElementById('userGreeting').textContent =
    name ? `Olá, ${name.split(' ')[0]}!` : 'Olá!';

goTo('campaignsPage');

window.scrollTo({
    top: 0,
    behavior: 'smooth'
});
}

// NAVEGAÇÃO ENTRE AS PÁGINAS

function goTo(pageId) {
document.querySelectorAll('.content-page').forEach(page => {
page.classList.toggle('active', page.id === pageId);
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
});

document.querySelector('.main-nav').classList.remove('open');

window.scrollTo({
    top: 0,
    behavior: 'smooth'
});
}

// SAIR DA CONTA

function logout() {
appPage.classList.remove('active');
homePage.classList.add('active');

loginForm.reset();
registerForm.reset();

showLogin();

window.scrollTo({
    top: 0,
    behavior: 'smooth'
});
}

// MENU PARA CELULAR

function toggleMenu() {
document.querySelector('.main-nav').classList.toggle('open');
}

// MOSTRAR OU OCULTAR SENHA

function togglePassword(inputId, button) {
const field = document.getElementById(inputId);

const showing = field.type === 'text';

field.type = showing ? 'password' : 'text';

button.setAttribute(
    'aria-label',
    showing ? 'Mostrar senha' : 'Ocultar senha'
);
}

// AVISOS NA TELA

function showToast(text) {
toast.textContent = text;
toast.classList.add('show');

window.setTimeout(() => {
    toast.classList.remove('show');
}, 3000);
}

// RECUPERAÇÃO DE SENHA

function forgotPassword() {
const email = document.getElementById('loginEmail').value.trim();

if (!email) {
    showMessage('Digite seu e-mail para receber orientações de recuperação.');
    document.getElementById('loginEmail').focus();
    return;
}

showMessage(
    'Este protótipo não possui envio de e-mail. Em uma versão real, aqui seria enviado o link de recuperação.'
);
}

// TERMOS E PRIVACIDADE

function showInfo(title, text) {
showToast(${title}: ${text});
}

// FORMULÁRIO DE LOGIN

loginForm.addEventListener('submit', event => {
event.preventDefault();

const email = document.getElementById('loginEmail').value.trim();
const password = document.getElementById('loginPassword').value;

if (!email || !password) {
    showMessage('Preencha seu e-mail e sua senha.');
    return;
}

// Demonstração: não existe autenticação real nem banco de dados.
enterApp(email.split('@')[0]);

showToast('Acesso de demonstração iniciado. Seja bem-vindo(a)!');
});

// FORMULÁRIO DE CADASTRO

registerForm.addEventListener('submit', event => {
event.preventDefault();

const name = document.getElementById('fullName').value.trim();
const email = document.getElementById('registerEmail').value.trim();
const password = document.getElementById('registerPassword').value;
const confirmation = document.getElementById('confirmPassword').value;

if (!name || !email || !password || !confirmation) {
    showMessage('Preencha todos os campos para continuar.');
    return;
}

if (password.length < 8) {
    showMessage('Sua senha precisa ter pelo menos 8 caracteres.');
    return;
}

if (password !== confirmation) {
    showMessage('As senhas não são iguais. Confira e tente novamente.');
    return;
}

enterApp(name);

showToast('Cadastro demonstrativo concluído. Bem-vindo(a) ao SkinConnect!');
});
// QUIZ SKINCONNECT

const questions = [{
question: "Qual é uma das principais formas de prevenir o câncer de pele?",
answers: [
"Usar protetor solar e outras formas de proteção",
"Tomar sol sem proteção",
"Evitar beber água",
"Usar roupas escuras"
],
correct: 0
},
{
question: "É necessário se proteger do sol em dias nublados?",
answers: [
"Não, porque as nuvens bloqueiam toda a radiação",
"Sim, a radiação UV também pode atingir a pele",
"Somente durante o verão",
"Somente na praia"
],
correct: 1
},
{
question: "Qual alteração na pele merece avaliação profissional?",
answers: [
"Uma pinta que muda de tamanho, forma ou cor",
"Uma pinta que permanece igual",
"A pele hidratada",
"Uma marca de roupa"
],
correct: 0
},
{
question: "O que significa a letra E da regra ABCDE?",
answers: [
"Exposição",
"Escurecimento",
"Evolução",
"Exame"
],
correct: 2
},
{
question: "Onde você pode procurar atendimento inicial pelo SUS ao notar uma alteração suspeita na pele?",
answers: [
"Em uma Unidade Básica de Saúde (UBS)",
"Somente em uma farmácia",
"Em uma loja de cosméticos",
"Não precisa procurar atendimento"
],
correct: 0
}
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

function loadQuestion() {
const question = questions[currentQuestion];

document.getElementById("questionNumber").textContent =
    `Pergunta ${currentQuestion + 1} de ${questions.length}`;

document.getElementById("progressPercent").textContent =
    `${Math.round(((currentQuestion + 1) / questions.length) * 100)}%`;

document.getElementById("progressBar").style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

document.getElementById("questionText").textContent =
    question.question;

const options = document.getElementById("answerOptions");
options.innerHTML = "";

selectedAnswer = null;

question.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.className = "answer-option";
    button.textContent = answer;

    button.addEventListener("click", () => {
        document.querySelectorAll(".answer-option").forEach(option => {
            option.classList.remove("selected");
        });

        button.classList.add("selected");
        selectedAnswer = index;

        document.getElementById("nextQuestion").disabled = false;
    });

    options.appendChild(button);
});

document.getElementById("nextQuestion").disabled = true;
document.getElementById("nextQuestion").textContent =
    currentQuestion === questions.length - 1 ?
    "Ver resultado →" :
    "Próxima pergunta →";
}

function nextQuestion() {
if (selectedAnswer === null) return;

if (selectedAnswer === questions[currentQuestion].correct) {
    score++;
}

currentQuestion++;

if (currentQuestion < questions.length) {
    loadQuestion();
} else {
    showQuizResult();
}
}

function showQuizResult() {
document.getElementById("quizContent").classList.add("hidden");
document.getElementById("quizResult").classList.remove("hidden");

document.getElementById("resultText").textContent =
    `Você acertou ${score} de ${questions.length} perguntas!`;

let feedback = "";

if (score === 5) {
    feedback = "Excelente! Você demonstrou conhecer muito bem os cuidados com a pele.";
} else if (score >= 3) {
    feedback = "Muito bem! Você já conhece bastante. Continue aprendendo e compartilhando informação.";
} else {
    feedback = "Que tal revisar nossos conteúdos educativos? Aprender também é uma forma de prevenção!";
}

document.getElementById("resultMessage").textContent = feedback;

document.getElementById("questionNumber").textContent = "Quiz concluído";
document.getElementById("progressPercent").textContent = "100%";
document.getElementById("progressBar").style.width = "100%";
}

function restartQuiz() {
currentQuestion = 0;
score = 0;
selectedAnswer = null;

document.getElementById("quizContent").classList.remove("hidden");
document.getElementById("quizResult").classList.add("hidden");

loadQuestion();
}

// Inicializa o quiz
loadQuestion();