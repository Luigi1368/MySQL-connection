import { conection } from "./conection.js"


export async function listarProdutos() {
  const comando = `
    Select * from Padaria_Parretos`

  let [registros] = await conection.query(comando);
  return registros;
}


export async function inserirProduto(nomeProduto) {
  const comando = `
    insert into Padaria_Parretos (Nome_produto, Categoria_produto, Preço, Validade, Disponível)
                values (?, ?, ?, ?, ?)
  `

  let [info] = await conection.query(comando, [nomeProduto.Nome_produto, nomeProduto.Categoria_produto, nomeProduto.Preço, nomeProduto.Validade,  nomeProduto.Disponível]);
  return info.insertId;
}