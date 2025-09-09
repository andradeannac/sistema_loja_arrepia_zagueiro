import { Produtos } from "./Produtos";

export class Vestuario extends Produtos {

    private _tamanho: string;

    constructor(codigo: number, nome: string, preco: number, estoque: number, tipo: number, tamanho: string) {
        super(codigo, nome, preco, estoque, tipo);
        this._tamanho = tamanho;
    }

    public get tamanho(){
        return this._tamanho;
    }

    public set tamanho(tamanho: string){
        this._tamanho = tamanho;
    }

    public visualizar(): void {
        super.visualizar();
        console.log("Tamanho: " + this._tamanho);
    }
    
}