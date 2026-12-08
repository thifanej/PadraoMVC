const validar = (schema) => (req, res, next) => {
  const resultado = schema.safeParse(req.body);

  if (!resultado.success) {
    const errosAmigaveis = resultado.error.issues.map((erro) => ({
      campo: erro.path[0],
      mensagem: erro.message
    }));

    return res.status(400).json({
      erro: "Dados inválidos enviados na requisição",
      detalhes: errosAmigaveis
    });
  }

  next();
};

module.exports = validar;