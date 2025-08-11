import { conection } from "./conection.js"


export async function listarAlunos() {
  const comando = `
    Select * from alunos`

  let [registros] = await conection.query(comando);
  return registros;
}


export async function inserirAluno(novoAluno) {
  const comando = `
    insert into Alunos (nome, matricula,curso,email)
               values (?, ?, ?, ?)
  `

  let [info] = await conection.query(comando, [novoAluno.nome, novoAluno.matricula, novoAluno.curso, novoAluno.email]);
  return info.insertId;
}