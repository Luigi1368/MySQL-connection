import { conection } from "./conection.js"


export async function listarTurma() {
  const comando = `
    Select * from zodd`

  let [registros] = await conection.query(comando);
  return registros;
}


export async function inserirTurma(novaTurma) {
  const comando = `
    insert into zodd  (nm_turma, ds_curso, nr_ano_letivo, qtd_capacidade, bt_ativo, dt_inclusao)
               values (?, ?, ?, ?, ?, ?)
  `

  let [info] = await conection.query(comando, [novaTurma.nm_turma, novaTurma.ds_curso, novaTurma.nr_ano_letivo, novaTurma.qtd_capacidade, novaTurma.bt_ativo, novaTurma.dt_inclusao]);
  return info.insertId;
}