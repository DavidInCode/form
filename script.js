function fazerPedido(){

    const nome = document.getElementById("nome").value;
    const tamanho = document.getElementById("tamanho").value;
    const sabor = document.getElementById("sabor").value;
    const cobertura = document.getElementById("cobertura").checked;

    const resultado = document.getElementById("resultado");

    if(nome == "" || tamanho == "" || sabor == ""){

        resultado.style.display = "block";

        resultado.innerHTML = `
            <h3>⚠ Preencha todos os campos!</h3>
        `;

        return;
    }

    let pedido = `
        <h3>✅ Pedido realizado!</h3>

        <p><strong>Nome:</strong> ${nome}</p>

        <p><strong>Tamanho:</strong> ${tamanho}</p>

        <p><strong>Sabor:</strong> ${sabor}</p>
    `;

    if(cobertura){
        pedido += `<p><strong>Cobertura:</strong> Sim</p>`;
    }else{
        pedido += `<p><strong>Cobertura:</strong> Não</p>`;
    }

    resultado.innerHTML = pedido;
    resultado.style.display = "block";

}