const prompt = require("prompt-sync")({sigint: true});

const Alexo = 'Alexo';

function apresentar() {
    let nomeUsuario = prompt(`Olá, eu me chamo ${Alexo}! Como você se chama? `);
    console.log(`Prazer em te conhecer, ${nomeUsuario}!`);
    console.log('\nEscolha uma das opções:');
}

function conceitosBasicos() {
    let conceitos = [
        '- Variáveis: Espaço de armazenamento com um nome que guarda dados (como números, textos ou valores booleanos) que podem ser alterados durante a execução de um programa.',
        '- Estruturas de controle: Comandos que determinam a ordem em que as instruções de um programa são executadas. Ex: If, Else if, Else e Switch.',
        '- Funções: É um bloco de código reutilizável que executa uma tarefa específica. Recebe entradas (parâmetros) e devolve um valor de saída (return).',
        '- Linguagens de programação: Conjuntos de regras e instruções que permitem a comunicação entre humanos e computadores, usadas para criar um software (Python, JavaScript, Java).'
    ];

    let continuar = true;

    while (continuar === true) {
        console.log('\nO que você quer aprender hoje?');
        console.log('1 - Variáveis');
        console.log('2 - Estruturas de controle');
        console.log('3 - Funções');
        console.log('4 - Linguagens de programação');
        console.log('5 - Voltar ao menu');

        let escolha = prompt('Escolha uma das opções (1 - 5): ');

        if (escolha === '1') {
            console.log('\n' + conceitos[0]);
        } else if (escolha === '2') {
            console.log('\n' + conceitos[1]);
        } else if (escolha === '3') {
            console.log('\n' + conceitos[2]);
        } else if (escolha === '4') {
            console.log('\n' + conceitos[3]);
        } else if (escolha === '5') {
            continuar = false; 
        } else {
            console.log('\nOpção inválida!');
        }
    }
}

function boasPraticas() {
    let dicas = [
        '- Comente seu código para facilitar a leitura.',
        '- Use nomes claros para variáveis e funções.',
        '- Evite código duplicado; crie funções reutilizáveis.',
        '- Mantenha seu código organizado em módulos.',
        '- Teste seu código sempre que fizer alterações.'
    ];
    console.log(dicas, '\nEssas dicas vão fazer com que o seu código seja claro, legível e tenha fácil manutenção.');
}

function recomendadorEstudo() {
    let continuar = true;

    while (continuar === true) {
        console.log('\nQual área você quer estudar hoje?');
        console.log('1 - Lógica de programação');
        console.log('2 - Front-end');
        console.log('3 - Back-end');
        console.log('4 - Voltar ao menu');

        let escolha = prompt('Escolha uma das opções (1 - 4): ');

        if (escolha === '1') {
            console.log('\nLógica: Comece praticando variáveis, loops e condições em Python ou JavaScript.\n');
        } else if (escolha === '2') {
            console.log('\nFront-end: Aprenda HTML, CSS e JavaScript. Experimente criar páginas simples!\n');
        } else if (escolha === '3') {
            console.log('\nBack-end: Estude Node.js ou Python com Flask. Faça pequenos projetos com banco de dados.\n');
        } else if (escolha === '4') {
            continuar = false; 
        } else {
            console.log('\nOpção inválida! Tente novamente.\n');
        }
    }
}

function menu() {
    console.log(`\n-----------------${Alexo}-----------------`);
    console.log('1 - Explicar um conceito de programação');
    console.log('2 - Dar dica de boas práticas');
    console.log('3 - Receber uma dica de estudo');
    console.log('4 - Sair');
}

apresentar();

let opcao;
do {
    menu();
    opcao = prompt('Escolha uma opção: ');

    switch (opcao) {
        case '1':
            conceitosBasicos();
            break;
        case '2':
            boasPraticas();
            break;
        case '3':
            recomendadorEstudo();
            break;
        case '4':
            console.log('\nAté outra hora, parceiro! Continue "codando"!');
            process.exit(0);
            break;
        default:
            console.log('\nOpção inválida!');
            break;
    }
} while (opcao !== '4');