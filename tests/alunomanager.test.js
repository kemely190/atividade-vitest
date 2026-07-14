import { describe, it, expect } from "vitest";
import AlunoManager from "../entities/AlunoManager.js";

describe("AlunoManager", () => {

    it("Deve adicionar um aluno", () => {

        const manager = new AlunoManager();

        manager.adicionar("Kemely", "2026001");

        expect(manager.listar().length).toBe(1);

    });

});