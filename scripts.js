//Função para limpar os campos
function limparCampos() {
    document.getElementById("logradouro").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("estado").value = "";
    document.getElementById("numero").value = "";
}

//Função para salvar os dados
function salvarDados() {
    const dados = {
        cep: document.getElementById("cep").value,
        logradouro: document.getElementById("logradouro").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value,
        numero: document.getElementById("numero").value
    };

    localStorage.setItem("endereco", JSON.stringify(dados));
}

//Restaurar dados ao carregar
window.addEventListener("load", () => {
    const dados = JSON.parse(localStorage.getItem("endereco"));

    if (dados) {
        document.getElementById("cep").value = dados.cep;
        document.getElementById("logradouro").value = dados.logradouro;
        document.getElementById("bairro").value = dados.bairro;
        document.getElementById("cidade").value = dados.cidade;
        document.getElementById("estado").value = dados.estado;
        document.getElementById("numero").value = dados.numero;
    }
});

//Quando o usuário digita no CEP
document.getElementById("cep").addEventListener("input", (evento) => {
    const cepInformado = evento.target.value.trim().replace(/\D/g, "");
    const erroCep = document.getElementById("erroCep");

    //Limpa mensagem enquanto digita
    erroCep.textContent = "";

    //Se apagar tudo = limpa os campos
    if (cepInformado.length === 0) {
        limparCampos();
        return;
    }

    //Se tiver menos de 8 dígitos = mostra erro
    if (cepInformado.length < 8) {
        erroCep.textContent = "CEP inválido";
        limparCampos();
    }
});

//Ouvir o evento de quando o usuário sair do campo de CEP
document.getElementById("cep").addEventListener("blur", (evento)=> {
    const elemento = evento.target;
    const cepInformado = elemento.value.trim().replace(/\D/g, "");
    const erroCep = document.getElementById("erroCep");

//Limpa mensagem anterior
erroCep.textContent = "";

//Validar o CEP
if(!(cepInformado.length === 8)){
    erroCep.textContent = "CEP inválido";
    limparCampos();
    return;
}

//Busca automáticamente o CEP no ViaCEP
fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
    .then(response => response.json())
    .then(data => {
        if(!data.erro){
            document.getElementById("logradouro").value = data.logradouro;
            document.getElementById("bairro").value = data.bairro;
            document.getElementById("cidade").value = data.localidade;
            document.getElementById("estado").value = data.uf;

            salvarDados();
        }else{
            erroCep.textContent = "CEP inválido";
            limparCampos();
        }
    })
     .catch(error => {
        erroCep.textContent = "CEP inválido";
        limparCampos();
        console.error("CEP não localizado: ", error);
     });
});

//Salva ao sair de qualquer campo
document.querySelectorAll("input").forEach(input => {
    input.addEventListener("blur", salvarDados);
});