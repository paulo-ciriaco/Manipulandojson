async function exibirDados(){

    const response = await fetch('dados.json');
    const jsonDados = await response.json();
    const nomeUsuario = document.getElementById('nome');


    nomeUsuario.innerHTML += ` 
    Nome: ${jsonDados[0].nome}<br>
    Idade: ${jsonDados[0].idade}<br>
    Profissão: ${jsonDados[0].profissao}<br>
    Endereço: ${jsonDados[0].endereco}<br>
    
    <br>Nome: ${jsonDados[1].nome}<br>
    Idade: ${jsonDados[1].idade}<br>
    Profissão: ${jsonDados[1].profissao}<br>
    Endereço: ${jsonDados[1].endereco}<br>

    <br>Nome: ${jsonDados[2].nome}<br>
    Idade: ${jsonDados[2].idade}<br>
    Profissão: ${jsonDados[2].profissao}<br>
    Endereço: ${jsonDados[2].endereco}<br>

    <br>Nome: ${jsonDados[3].nome}<br>
    Idade: ${jsonDados[3].idade}<br>
    Profissão: ${jsonDados[3].profissao}<br>
    Endereço: ${jsonDados[3].endereco}<br>

    <br>Nome: ${jsonDados[4].nome}<br>
    Idade: ${jsonDados[4].idade}<br>
    Profissão: ${jsonDados[4].profissao}<br>
    Endereço: ${jsonDados[4].endereco}<br>
    
    `
    ;


    


    console.log(jsonDados)


}

exibirDados()