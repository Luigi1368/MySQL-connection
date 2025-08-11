import { conection } from "./conection.js"


export async function listarCursos() {
  const comando = `
    Select * from curso`

  let [registros] = await conection.query(comando);
  return registros;
}


export async function inserirCurso(novoCurso) {
  const comando = `
    insert into curso ( nome_curso, descricao, carga_horaria, duracao)
               values (?, ?, ?, ?)
  `

  let [info] = await conection.query(comando, [novoCurso.nome_curso, novoCurso.descricao, novoCurso.carga_horaria, novoCurso.duracao]);
  return info.insertId;
}