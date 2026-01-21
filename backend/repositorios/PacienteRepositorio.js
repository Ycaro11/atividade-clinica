const Paciente = require('../entidades/Paciente');

let listaDePacientes = []; 

class PacienteRepositorio {
    buscarTodos() {
        return listaDePacientes;
    }

    salvar(dados) {
        const novoId = Date.now();
        const paciente = new Paciente(novoId, dados.nome, dados.cpf, dados.telefone);
        listaDePacientes.push(paciente);
        return paciente;
    }
}

module.exports = new PacienteRepositorio();