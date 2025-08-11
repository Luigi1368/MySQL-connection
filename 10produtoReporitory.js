import { conection } from "./conection.js"


export async function listarProduto() {
  const comando = `
    Select * from tb_produto`

  let [registros] = await conection.query(comando);
  return registros;
}


export async function inserirProduto(novoProduto) {
  const comando = `
    insert into tb_produto (id_categoria, nm_produto, vl_preco, vl_preco_promocional, bt_destaque, bt_promocao, bt_disponivel, qtd_estoque, ds_detalhes)
               values (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `

  let [info] = await conection.query(comando, [novoProduto.id_categoria, novoProduto.nm_produto, novoProduto.vl_preco, novoProduto.vl_preco_promocional, novoProduto.bt_destaque, novoProduto.bt_promocao, novoProduto.bt_disponivel, novoProduto.qtd_estoque, novoProduto.ds_detalhes]);
  return info.insertId;
}