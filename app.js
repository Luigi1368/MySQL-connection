import express from 'express';
const api = express();
api.use(express.json());

import * as repo from './1alunoRepository.js'
import * as repo2 from './2cursoRepository.js'
import * as repo3 from './3materiaisRepository.js'
import * as repo4 from './4valeRepository.js'
import * as repo5 from './5padariaRepository.js'
import * as repo6 from './6ben10Repository.js'
import * as repo7 from './7livrosRepository.js'
import * as repo8 from './8tenisRepository.js'
import * as repo9 from './9turmaRepository.js'
import * as repo1 from './10produtoReporitory.js'


//////////////////////////////////////////////
api.get('/aluno', async (req, resp) => {
    let registros = await repo.listarAlunos();
    resp.send(registros);
})

api.post('/aluno', async (req, resp) => {
    let novAluno = req.body;

    let id = await repo.inserirAluno(novAluno);
    resp.send({
        novoId: id
    })
})
//////////////////////////////////////////////
//////////////////////////////////////////////
api.get('/curso', async (req, resp) => {
    let registros = await repo2.listarCursos();
    resp.send(registros);
})

api.post('/curso', async (req, resp) => {
    let novCurso = req.body;

    let id = await repo2.inserirCurso(novCurso);
    resp.send({
        novoId: id
    })
})
//////////////////////////////////////////////
//////////////////////////////////////////////
api.get('/material', async (req, resp) => {
    let registros = await repo3.listarMateriais();
    resp.send(registros);
})

api.post('/material', async (req, resp) => {
    let novMaterial = req.body;

    let id = await repo3.inserirMaterial(novMaterial);
    resp.send({
        novoId: id
    })
})
//////////////////////////////////////////////
//////////////////////////////////////////////
api.get('/vale', async (req, resp) => {
    let registros = await repo4.listarVales();
    resp.send(registros);
})

api.post('/vale', async (req, resp) => {
    let novVale = req.body;

    let id = await repo4.inserirVale(novVale);
    resp.send({
        novoId: id
    })
})
//////////////////////////////////////////////
//////////////////////////////////////////////
api.get('/padaria', async (req, resp) => {
    let registros = await repo5.listarProdutos();
    resp.send(registros);
})

api.post('/padaria', async (req, resp) => {
    let novpao = req.body;

    let id = await repo5.inserirProduto(novpao);
    resp.send({
        novoId: id
    })
})
//////////////////////////////////////////////
//////////////////////////////////////////////
api.get('/ben10', async (req, resp) => {
    let registros = await repo6.listarAliens();
    resp.send(registros);
})

api.post('/ben10', async (req, resp) => {
    let novAlien = req.body;

    let id = await repo6.inserirAlien(novAlien);
    resp.send({
        novoId: id
    })
})
//////////////////////////////////////////////
//////////////////////////////////////////////
api.get('/livros', async (req, resp) => {
    let registros = await repo7.listarLivros();
    resp.send(registros);
})

api.post('/livros', async (req, resp) => {
    let novLivro = req.body;

    let id = await repo7.inserirLivro(novLivro);
    resp.send({
        novoId: id
    })
})
//////////////////////////////////////////////
//////////////////////////////////////////////
api.get('/tenis', async (req, resp) => {
    let registros = await repo8.listarTenis();
    resp.send(registros);
})

api.post('/tenis', async (req, resp) => {
    let novTenis = req.body;

    let id = await repo8.inserirTenis(novTenis);
    resp.send({
        novoId: id
    })
})
//////////////////////////////////////////////
//////////////////////////////////////////////
api.get('/turma', async (req, resp) => {
    let registros = await repo9.listarTurma();
    resp.send(registros);
})

api.post('/turma', async (req, resp) => {
    let novTurma = req.body;

    let id = await repo9.inserirTurma(novTurma);
    resp.send({
        novoId: id
    })
})
//////////////////////////////////////////////
//////////////////////////////////////////////
api.get('/produto', async (req, resp) => {
    let registros = await repo1.listarProduto();
    resp.send(registros);
})

api.post('/produto', async (req, resp) => {
    let novProduto = req.body;

    let id = await repo1.inserirProduto(novProduto);
    resp.send({
        novoId: id
    })
})
//////////////////////////////////////////////


api.listen(5050, () => console.log('----> API em andamento com sucesso...'));