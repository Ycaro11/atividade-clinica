# Sistema de Gestão Odontológica

Projeto desenvolvido para a disciplina de Arquitetura de Sistemas. O objetivo é criar um sistema web para controlar os pacientes e agendamentos de uma clínica.

## Arquitetura do Projeto

O sistema não é monolítico. Ele foi dividido em camadas para facilitar a manutenção, conforme solicitado na atividade:

1. **Camada de Apresentação (Frontend):** - Feita em HTML, CSS e JavaScript.
   - Responsável por mostrar os dados e pegar as informações do usuário.
   
2. **Camada de Aplicação (Backend):**
   - Feita em Node.js com Express.
   - Contém as regras de negócio e validações.
   
3. **Camada de Persistência:**
   - Responsável por salvar os dados (Simulada via Repositório em memória para facilitar os testes locais).

## Estrutura de Pastas

Organizei o código separando claramente as responsabilidades:

- `backend/entidades`: Modelos dos dados (Ex: Paciente).
- `backend/repositorios`: Onde os dados são salvos e recuperados.
- `backend/controladores`: Onde a lógica acontece e recebe os pedidos da API.
- `backend/rotas`: Definição dos endereços da API.
- `frontend`: Arquivos visuais do site.

## Tecnologias

- **Backend:** Node.js
- **Frontend:** HTML5 e JavaScript (Fetch API)
- **Controle de Versão:** Git/GitHub

## Como Rodar o Projeto

1. Instale o Node.js no computador.
2. Abra a pasta `backend` no terminal e rode:
   ```bash
   npm install
   node app.js