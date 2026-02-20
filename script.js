let contatos = [];

function cadastrarContato(event) {
    event.preventDefault(); // Evita o recarregamento da página

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;

    const novoContato = {
        nome,
        email,
        telefone
    };

    contatos.push(novoContato);
    atualizarTabela();
    atualizarTotalContatos();

    // Limpa os campos
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("telefone").value = "";
}

function atualizarTabela() {
    const tabela = document.getElementById("tabelaContatos").getElementsByTagName('tbody')[0];
    tabela.innerHTML = ""; // Limpa a tabela antes de atualizar

    contatos.forEach((contato, index) => {
        const row = tabela.insertRow();

        const cellNome = row.insertCell(0);
        const cellEmail = row.insertCell(1);
        const cellTelefone = row.insertCell(2);
        const cellAcoes = row.insertCell(3);

        cellNome.textContent = contato.nome;
        cellEmail.textContent = contato.email;
        cellTelefone.textContent = contato.telefone;

        // Botões de Ação (Alterar / Excluir)
        const btnAlterar = document.createElement("button");
        btnAlterar.textContent = "Alterar";
        btnAlterar.onclick = () => alterarContato(index);
        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.onclick = () => excluirContato(index);

        cellAcoes.appendChild(btnAlterar);
        cellAcoes.appendChild(btnExcluir);
    });
}

function atualizarTotalContatos() {
    document.getElementById("totalContatos").textContent = `Total de Contatos: ${contatos.length}`;
}

function excluirContato(index) {
    contatos.splice(index, 1);
    atualizarTabela();
    atualizarTotalContatos();
}

function alterarContato(index) {
    const nome = prompt("Digite o novo nome:", contatos[index].nome);
    const email = prompt("Digite o novo e-mail:", contatos[index].email);
    const telefone = prompt("Digite o novo telefone:", contatos[index].telefone);

    if (nome && email && telefone) {
        contatos[index] = { nome, email, telefone };
        atualizarTabela();
    }
}

function filtrarContatos() {
    const filtro = document.getElementById("filtro").value.toLowerCase();
    const contatosFiltrados = contatos.filter(contato => contato.nome.toLowerCase().includes(filtro));
    
    const tabela = document.getElementById("tabelaContatos").getElementsByTagName('tbody')[0];
    tabela.innerHTML = ""; // Limpa a tabela antes de atualizar

    contatosFiltrados.forEach((contato, index) => {
        const row = tabela.insertRow();

        const cellNome = row.insertCell(0);
        const cellEmail = row.insertCell(1);
        const cellTelefone = row.insertCell(2);
        const cellAcoes = row.insertCell(3);

        cellNome.textContent = contato.nome;
        cellEmail.textContent = contato.email;
        cellTelefone.textContent = contato.telefone;

        const btnAlterar = document.createElement("button");
        btnAlterar.textContent = "Alterar";
        btnAlterar.onclick = () => alterarContato(index);
        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.onclick = () => excluirContato(index);

        cellAcoes.appendChild(btnAlterar);
        cellAcoes.appendChild(btnExcluir);
    });

    document.getElementById("totalContatos").textContent = `Total de Contatos: ${contatosFiltrados.length}`;
}