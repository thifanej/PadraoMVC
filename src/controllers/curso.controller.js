const prisma = require('../config/prisma');

const listarCursos = async (req, res) => {
  try {
    const cursos = await prisma.curso.findMany({
      include: { alunos: true },
    });
    res.status(200).json(cursos);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao buscar cursos no MySQL' });
  }
};

const criarCurso = async (req, res) => {
  try {
    const novoCurso = await prisma.curso.create({
      data: req.body,
    });
    res.status(201).json(novoCurso);
  } catch (erro) {
    // P2002 = curso duplicado
    if (erro.code === 'P2002') {
      return res.status(400).json({ erro: 'Este curso já existe!' });
    }
    res.status(500).json({ erro: 'Erro ao salvar curso no MySQL' });
  }
};

module.exports = { listarCursos, criarCurso };