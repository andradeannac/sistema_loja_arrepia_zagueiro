import { Produtos } from "../model/Produtos";
import { ProdutosRepository } from "../repository/ProdutosRepository";
import { colors } from "../util/Colors";

export class ProdutosController implements ProdutosRepository{

    private listaProdutos: Array<Produtos> = new Array();
    codigo: number = 0;

    procurarPorCodigo(codigo: number): void {
        throw new Error("Method not implemented.");
    }
    listarTodas(): void {
        for (let produtos of this.listaProdutos){
            produtos.visualizar()
        }
    }
    cadastrar(produto: Produtos): void {
        this.listaProdutos.push(produto);
        console.log(colors.fg.green, "o produto " + produto.nome + " foi cadastrado com sucesso!", colors.reset);
    }
    atualizar(produto: Produtos): void {
        throw new Error("Method not implemented.");
    }
    deletar(produto: Produtos): void {
        throw new Error("Method not implemented.");
    }
    vender(nome: string, qtd: number): void {
        throw new Error("Method not implemented.");
    }

    public gerarCodigo(): number {
        return ++ this.codigo;
    }

    public buscarNoArray(codigo: number): Produtos | null {
        for (let produto of this.listaProdutos){
            if (produto.codigo === codigo){
                return produto;
            }
        }

        return null;

    }
    
}