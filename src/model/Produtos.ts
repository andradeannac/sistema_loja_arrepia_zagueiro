export abstract class Produtos {

    private _nome: string;

    private _preco: number;
    private _estoque: number;
    private _tipo: number;
    private _codigo: number;

    constructor(codigo: number, nome: string, preco: number, estoque: number, tipo: number) {
        this._codigo = codigo;
        this._nome = nome;
        this._preco = preco;
        this._estoque = estoque;
        this._tipo = tipo;
    }

    public get codigo(){
        return this._codigo;
    }

    public set codigo(codigo: number){
        this._codigo = codigo;
    }

    public get nome() {
        return this._nome;
    }

    public set nome(nome: string){
        this._nome = nome;
    }

    public get preco(){
        return this._preco;
    }

    public set preco(preco: number){
        this._preco = preco;
    }

    public get estoque(){
        return this._estoque;
    }

    public set estoque(estoque: number){
        this._estoque = estoque;
    }

    public get tipo(){
        return this._tipo;
    }

    public set tipo(tipo: number){
        this._tipo = tipo;
    }

    public vender(qtd: number): boolean {
        if(this._estoque < qtd){
            console.log("Produto sem estoque");
            return false;
        }
        
        this._estoque = this._estoque - qtd;
        return true;
    }

    public visualizar(): void {

        let tipo: string = "";

        switch (this._tipo) {
            case 1:
                tipo = "Vestuário";
                break;
            case 2:
                tipo = "Acessórios";
                break;
        }

        console.log("\n\n*****************************************************");
        console.log("Dados do Produto:");
        console.log("*****************************************************");
        console.log("Codigo do Produto: " + this._codigo);
        console.log("Nome do Produto: " + this._nome);
        console.log("Preco: " + this._preco.toFixed(2));
        console.log("Estoque: " + this._estoque);
        console.log("Tipo: " + tipo);

    }
}