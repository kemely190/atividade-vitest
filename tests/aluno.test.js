import { describe, it, expect } from "vitest";
import Aluno from "../entities/Aluno.js";

describe("Aluno", () => {

    it("Deve criar um aluno", () => {

        const aluno = new Aluno();

        aluno.criar("Kemely", "2026001");

        expect(aluno.nome).toBe("Kemely");
        expect(aluno.matricula).toBe("2026001");

    });

    it("Deve retornar os dados do aluno", () => {

        const aluno = new Aluno("Kemely", "2026001");

        expect(aluno.ler()).toEqual({
            nome: "Kemely",
            matricula: "2026001"
        });

    });

});