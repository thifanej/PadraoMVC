const prisma = require('../config/prisma');

const listarAlunos = async (req, res) => {
  try {
    const listaAlunos = await prisma.aluno.findMany({
      include: { curso: true },
    });
    res.status(200).json(listaAlunos);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao buscar alunos no MySQL' });
  }
};

const buscarAlunoPorId = async (req, res) => {
  try {
    const aluno = await prisma.aluno.findUnique({
      where: { id: Number(req.params.id) },
      include: { curso: true },
    });

    if (!aluno) {
      return res.status(404).json({ erro: 'Aluno não encontrado' });
    }

    res.status(200).json(aluno);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao buscar aluno no MySQL' });
  }
};

const criarAluno = async (req, res) => {
  try {
    const novoAluno = await prisma.aluno.create({
      data: req.body,
      include: { curso: true },
    });
    res.status(201).json(novoAluno);
  } catch (erro) {
    if (erro.code === 'P2003') {
      return res.status(400).json({ erro: 'O cursoId informado não existe!' });
    }
    if (erro.code === 'P2002') {
      return res.status(400).json({ erro: 'Este e-mail já está cadastrado no banco!' });
    }
    res.status(500).json({ erro: 'Erro ao salvar aluno no MySQL' });
  }
};

const atualizarAluno = async (req, res) => {
  try {
    const alunoAtualizado = await prisma.aluno.update({
      where: { id: Number(req.params.id) },
      data: req.body,
      include: { curso: true },
    });
    res.status(200).json(alunoAtualizado);
  } catch (erro) {
    if (erro.code === 'P2025') {
      return res.status(404).json({ erro: 'Aluno não encontrado' });
    }
    if (erro.code === 'P2002') {
      return res.status(400).json({ erro: 'Este e-mail já está cadastrado no banco!' });
    }
    if (erro.code === 'P2003') {
      return res.status(400).json({ erro: 'O cursoId informado não existe!' });
    }
    res.status(500).json({ erro: 'Erro ao atualizar aluno no MySQL' });
  }
};

const deletarAluno = async (req, res) => {
  try {
    await prisma.aluno.delete({
      where: { id: Number(req.params.id) },
    });
    res.status(200).json({ mensagem: 'Aluno removido do banco!' });
  } catch (erro) {
    if (erro.code === 'P2025') {
      return res.status(404).json({ erro: 'Aluno não encontrado' });
    }
    res.status(500).json({ erro: 'Erro ao remover aluno do MySQL' });
  }
};

module.exports = {
  listarAlunos,
  buscarAlunoPorId,
  criarAluno,
  atualizarAluno,
  deletarAluno
};