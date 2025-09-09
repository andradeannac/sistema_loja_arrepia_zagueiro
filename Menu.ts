import readlinesync = require("readline-sync");
import { colors } from './src/util/Colors';
import { Vestuario } from "./src/model/Vestuario";
import { Acessorios } from "./src/model/Acessorios";
import { ProdutosController } from "./src/controller/ProdutosController";

export function main() {

    let produtos: ProdutosController = new ProdutosController();

    // variaveis auxiliares
    let preco, estoque, tipo, codigo, qtd: number;
    let nome, tamanho: string;
    const tiposProdutos = ["Vestuario","Acessorios"];

    //testes

    console.log("\nCriar Contas\n");

    let v1: Vestuario = new Vestuario(produtos.gerarCodigo(), "camisa do remo", 350, 1, 1, "M");
    produtos.cadastrar(v1);

    let v2: Vestuario = new Vestuario(produtos.gerarCodigo(), "camisa do Paysandu", 300, 1, 1, "GG");
    produtos.cadastrar(v2);

    let a1: Acessorios = new Acessorios(produtos.gerarCodigo(), "Boné da Tuna", 300, 1, 1);
    produtos.cadastrar(a1);

    let a2: Acessorios = new Acessorios(produtos.gerarCodigo(), "Boné do Castanhal", 300, 1, 1);
    produtos.cadastrar(a2);

    produtos.listarTodas();

    // menu
    let opcao: number;

    while (true) {

        console.log(colors.bg.black, colors.fg.yellow, 
                    "*****************************************************");
        console.log("                                                     ");
        console.log("Arrepia Zagueiro Sistema de gerenciamento de produtos");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar produto                    ");
        console.log("            2 - Listar todos os produtos             ");
        console.log("            3 - Buscar produto por Numero            ");
        console.log("            4 - Atualizar Dados do produto           ");
        console.log("            5 - Apagar produto                       ");
        console.log("            6 - Vender produto                       ");
        console.log("            7 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ", 
        colors.reset);

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 7) {
            console.log(colors.fg.greenstrong, 
                "\nArrepia Zagueiro, seu manto, sua história!");
            sobre();
            console.log(colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log(colors.fg.whitestrong, 
                    "\n\nCadastrar Produto\n\n", colors.reset);
                nome = readlinesync.question("Digite o nome do produto: ");

                preco = readlinesync.questionFloat("Digite o preco do produto (R$): ");

                tipo = readlinesync.keyInSelect(tiposProdutos, "", {cancel: false}) + 1;

                estoque = readlinesync.questionInt("Digite a quantidade de estoque disponivel: ");

                switch(tipo){
                    case 1:
                        tamanho = readlinesync.question("Digite o tamanho do produto: ");
                        produtos.cadastrar(
                            new Vestuario(produtos.gerarCodigo(), nome, preco, estoque, tipo, tamanho)
                        );
                    break
                    case 2:
                        produtos.cadastrar(
                            new Acessorios(produtos.gerarCodigo(), nome, preco, estoque, tipo)
                        );
                    break
                }

                keyPress()
                break;
            case 2:
                console.log(colors.fg.whitestrong, 
                    "\n\nListar todos os produtos\n\n", colors.reset);

                    produtos.listarTodas();

                keyPress()
                break;
            case 3:
                console.log(colors.fg.whitestrong, 
                    "\n\nConsultar Produto - por codigo\n\n", colors.reset);
                    codigo = readlinesync.questionInt("digite o codigo do produto: ");
                    produtos.procurarPorCodigo(codigo);
                keyPress()
                break;
            case 4:
                console.log(colors.fg.whitestrong, 
                    "\n\nAtualizar dados do Produto\n\n", colors.reset);
                codigo = readlinesync.questionInt("Digite o codigo do produto: ");

                let produto = produtos.buscarNoArray(codigo);

                if(produto != null){
                    nome = readlinesync.question("Digite o nome do produto: ");

                    preco = readlinesync.questionFloat("Digite o preco do produto (R$): ");

                    tipo = produto.tipo;

                    estoque = readlinesync.questionInt("Digite a quantidade de estoque disponivel: ");

                    switch(tipo){
                        case 1:
                            tamanho = readlinesync.question("Digite o tamanho do produto: ");
                            produtos.cadastrar(
                                new Vestuario(codigo, nome, preco, estoque, tipo, tamanho)
                            );
                        break
                        case 2:
                            produtos.cadastrar(
                                new Acessorios(codigo, nome, preco, estoque, tipo)
                            );
                        }
                }

                keyPress()
                break;
            case 5:
                console.log(colors.fg.whitestrong, 
                    "\n\nApagar um Produto\n\n", colors.reset);

                    codigo = readlinesync.questionInt("Digite o numero do produto a ser deletado: ");
                    produtos.deletar(codigo);

                keyPress()
                break;
            case 6:
                console.log(colors.fg.whitestrong, 
                    "\n\nVender Produto\n\n", colors.reset);
                    codigo = readlinesync.questionInt("Digite o codigo do produto: ");

                    qtd = readlinesync.questionInt("Digite a qtd vendida: ");

                    produtos.vender(codigo, qtd);

                keyPress()
                break;
            default:
                console.log(colors.fg.whitestrong, 
                    "\nOpção Inválida!\n", colors.reset);

                keyPress()
                break;
        }
    }

}

/* Função com os dados da pessoa desenvolvedora */
function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Anna Clara Andrade");
    console.log("Generation Brasil - generation@generation.org");
    console.log("github.com/conteudoGeneration");
    console.log("*****************************************************");
}

function keyPress(): void {
    console.log(colors.reset, "");
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}

main();