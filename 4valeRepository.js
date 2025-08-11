import { conection } from "./conection.js"


export async function listarVales() {
  const comando = `
    Select * from vale_alimentação`

  let [registros] = await conection.query(comando);
  return registros;
}


export async function inserirVale(novoVale) {
  const comando = `
    insert into vale_alimentação (nomeAlimento, regiaoComida, valorProduto, salarioFuncionario, disponivel, estoque)
               values (?, ?, ?, ?, ?, ?)
  `

  let [info] = await conection.query(comando, [novoVale.nomeAlimento, novoVale.regiaoComida, novoVale.valorProduto, novoVale.salarioFuncionario, novoVale.disponivel, novoVale.estoque]);
  return info.insertId;
}