export default class Aluno {

    constructor(nome = null, matricula = null) {
        this.nome = nome;
        this.matricula = matricula;
    }

    criar(nome, matricula) {
        this.nome = nome;
        this.matricula = matricula;
    }

    ler() {
        return {
            nome: this.nome,
            matricula: this.matricula
        };
    }

}