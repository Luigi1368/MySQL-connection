import mysql from 'mysql2/promise'


let conection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'LuIgI122190',
  database: 'Luu'
})


export { conection };