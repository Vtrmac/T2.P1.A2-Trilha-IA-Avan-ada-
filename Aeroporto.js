
export default class Aeroporto {
    constructor(nome) {
        this.nome = nome;
        this.listaDeVoos = [];
    }

    // DESAFIO 1: Como colocar um novo voo dentro do Array 'listaDeVoos'?
    adicionarVooNoRadar(novoVoo) {
        this.listaDeVoos.push(novoVoo);

        console.log(`Voo ${novoVoo.codigo} adicionado ao radar do aeroporto ${this.nome}.`);
    }

    // DESAFIO 2: Como buscar UM voo específico dentro do Array usando o código dele?
    buscarVoo(codigoProcurado) {
        let resultado = this.listaDeVoos.find(
            voo => voo.codigo === codigoProcurado);

        if (resultado) {
            return resultado;
        }

        return "Voo não encontrado.";
    }
}
