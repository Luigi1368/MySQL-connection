import { conection } from "./conection.js"


export async function listarMateriais() {
  const comando = `
    Select * from materiaisEscolares`

  let [registros] = await conection.query(comando);
  return registros;
}


export async function inserirMaterial(novoMaterial) {
  const comando = `
    insert into materiaisEscolares (nm_material, nm_marca, qtd_materialloja, ds_cor, vl_material, bt_disponivel)
               values (?, ?, ?, ?, ?, ?)
  `

  let [info] = await conection.query(comando, [novoMaterial.nm_material, novoMaterial.nm_marca, novoMaterial.qtd_materialloja, novoMaterial.ds_cor, novoMaterial.vl_material, novoMaterial.bt_disponivel]);
  return info.insertId;
}