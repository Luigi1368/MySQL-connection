import { conection } from "./conection.js"


export async function listarLivros() {
  const comando = `
    Select * from livros`

  let [registros] = await conection.query(comando);
  return registros;
}


export async function inserirLivro(novoLivro) {
  const comando = `
    INSERT INTO livros (titulo, autor, ano_publicacao, genero, editora, preco) 
               values (?, ?, ?, ?, ?, ?)
  `

  let [info] = await conection.query(comando, [novoLivro.titulo, novoLivro.autor, novoLivro.ano_publicacao, novoLivro.genero, novoLivro.editora, novoLivro.preco]);
  return info.insertId;
}