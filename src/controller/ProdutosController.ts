import { Produtos } from "../model/Produtos";
import { ProdutosRepository } from "../repository/ProdutosRepository";
import { colors } from "../util/Colors";

export class ProdutosController implements ProdutosRepository{

    private listaProdutos: Array<Produtos> = new Array();
    codigo: number = 0;

    procurarPorCodigo(codigo: number): void {
        let buscaProduto = this.buscarNoArray(codigo);

        if(buscaProduto != null){
            buscaProduto.visualizar();
        }else
        console.log(colors.fg.red, "O produto numero " + codigo + " nao foi encontrado", colors.reset)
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
        let buscaProduto = this.buscarNoArray(produto.codigo);
        
        if(buscaProduto != null){
            this.listaProdutos[this.listaProdutos.indexOf(buscaProduto)] = produto;
            console.log(colors.fg.green, "O produto numero:" + produto.codigo + " foi atualizado com sucesso.", colors.reset)
        }else
            console.log(colors.fg.red, "A produto numero:" + produto.codigo + " nao foi encontrada.", colors.reset)
    }
    deletar(codigo: number): void {
        let buscaProduto = this.buscarNoArray(codigo);
        if(buscaProduto != null){
            this.listaProdutos.splice(this.listaProdutos.indexOf(buscaProduto), 1);
            console.log(colors.fg.green, "O produto numero: " + codigo + " foi deletado com sucesso.", colors.reset)
        }else
        console.log(colors.fg.red, "O produto numero: " + codigo + " nao foi encontrado", colors.reset)
    }
    vender(codigo: number, qtd: number): void {
        let buscaProduto = this.buscarNoArray(codigo);
        if (buscaProduto != null){
            if (buscaProduto.vender(qtd) === true){
                console.log(colors.fg.green, "O produto numero: " + codigo + " foi vendido com sucesso.\nEstoque atual: " + buscaProduto.estoque, colors.reset);
                if(buscaProduto.estoque === 0){
                    this.deletar(codigo);
                    console.log(colors.fg.red, "O produto numero: " + codigo + " ficou fora de estoque", colors.reset);

                }
            }
        }else
        console.log(colors.fg.red, "O produto numero: " + codigo + " nao foi encontrado", colors.reset);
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