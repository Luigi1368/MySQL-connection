import { conection } from "./conection.js"


export async function listarAliens() {
  const comando = `
    Select * from ben10`

  let [registros] = await conection.query(comando);
  return registros;
}


export async function inserirAlien(novoAlien) {
  const comando = `
    insert into ben10 ( herói, planeta_ou_estrela, poder, versão_desenho)
               values (?, ?, ?, ?)
  `

  let [info] = await conection.query(comando, [novoAlien.herói, novoAlien.planeta_ou_estrela, novoAlien.poder, novoAlien.versão_desenho]);
  return info.insertId;
}