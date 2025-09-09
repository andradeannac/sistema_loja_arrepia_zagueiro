import { Produtos } from "../model/Produtos";

export interface ProdutosRepository {

    procurarPorCodigo(codigo: number): void;
    listarTodas(): void;
    cadastrar(produto: Produtos): void;
    atualizar(produto: Produtos): void;
    deletar(codigo: number): void;

    vender(codigo: number, qtd: number): void;
}