import Aluno from "./Aluno.js";

export default class AlunoManager {

    constructor() {
        this.alunos = [];
    }

    adicionar(nome, matricula) {

        const aluno = new Aluno(nome, matricula);

        this.alunos.push(aluno);

        return aluno;
    }

    listar() {
        return this.alunos;
    }

}