const repositorio = require('../repositorios/PacienteRepositorio');

exports.listar = (req, res) => {
    const dados = repositorio.buscarTodos();
    res.json(dados);
};

exports.cadastrar = (req, res) => {
    const { nome, cpf, telefone } = req.body;

    if (!nome || !cpf) {
        return res.status(400).json({ erro: "Nome e CPF são obrigatórios!" });
    }

    const novoPaciente = repositorio.salvar({ nome, cpf, telefone });
    res.status(201).json(novoPaciente);
};