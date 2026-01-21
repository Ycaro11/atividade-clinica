const API_URL = 'http://localhost:3000/api/pacientes';

async function carregarLista() {
    const resposta = await fetch(API_URL);
    const pacientes = await resposta.json();
    
    const lista = document.getElementById('lista');
    lista.innerHTML = '';

    pacientes.forEach(p => {
        const item = document.createElement('li');
        item.textContent = `${p.nome} - CPF: ${p.cpf} - Tel: ${p.telefone}`;
        lista.appendChild(item);
    });
}

async function cadastrarPaciente() {
    const nome = document.getElementById('nome').value;
    const cpf = document.getElementById('cpf').value;
    const telefone = document.getElementById('telefone').value;

    if(!nome) return alert("Preencha o nome!");

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, cpf, telefone })
    });

    document.getElementById('nome').value = '';
    document.getElementById('cpf').value = '';
    document.getElementById('telefone').value = '';
    carregarLista();
}


carregarLista();