const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

class Heroi{

    constructor(nome, idade, tipo){
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar(){

        let ataque = '';
        
        switch(true){
            case this.tipo == 1:
                ataque = 'espada';
                break;
            case this.tipo == 2:
                ataque = 'magia';
                break;
            case this.tipo == 3:
                ataque = 'artes marciais';
                break;
            case this.tipo == 4:
                ataque = 'shuriken';
                break;
            default:
                ataque = '0';
                break;
        }

        return ataque;
        
    }

}

function identificarTipo(tipo){

    let classe = '';
        
    switch(true){
        case tipo == 1:
            classe = 'Guerreiro';
            break;
        case tipo == 2:
            classe = 'Mago';
            break;
        case tipo == 3:
            classe = 'Monge';
            break;
        case tipo == 4:
            classe = 'Ninja';
            break;
    }

    return classe;

}

rl.question('Digite o nome do seu herói: ', (nome) => {
    rl.question('Digite a idade do seu herói: ', (idade) => {
        rl.question('1 - Guerreiro\n2 - Mago\n3 - Monge\n4 - Ninja\nDigite o número correspondente ao tipo do seu herói: ', (tipo) => {

            tipo = parseInt(tipo);

            const meuHeroi = new Heroi(nome, idade, tipo);
            const classe = identificarTipo(meuHeroi.tipo);
            const meuHeroi2 = new Heroi(nome, idade, classe);
            
            const ataque = meuHeroi.atacar();

            if(ataque == '0'){
                console.log('Digite um tipo válido!');
            }else{
                console.log(`O ${meuHeroi2.tipo} ${meuHeroi2.nome} atacou usando ${ataque}!`);
            }

            rl.close();

        });
    });
});