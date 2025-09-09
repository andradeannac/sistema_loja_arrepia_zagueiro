import { Produtos } from "./Produtos";

export class Acessorios extends Produtos {

    constructor(codigo: number, nome: string, preco: number, estoque: number, tipo: number) {
        super(codigo, nome, preco, estoque, tipo);
    }

    
}