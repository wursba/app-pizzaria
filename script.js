let clientes =
JSON.parse(localStorage.getItem("clientes")) || [];

let pedidos =
JSON.parse(localStorage.getItem("pedidos")) || [];

function salvarDados(){
    localStorage.setItem(
        "clientes",
        JSON.stringify(clientes)
    );

    localStorage.setItem(
        "pedidos",
        JSON.stringify(pedidos)
    );
}

function cadastrarCliente(){

    const nome =
    document.getElementById("nomeCliente").value;

    const telefone =
    document.getElementById("telefoneCliente").value;

    if(nome === "" || telefone === ""){
        alert("Preencha todos os campos");
        return;
    }

    clientes.push({
        nome,
        telefone
    });

    salvarDados();
    atualizarTela();
}

function criarPedido(){

    const cliente =
    document.getElementById("clientePedido").value;

    const pizza =
    document.getElementById("pizza").value;

    if(cliente === ""){
        alert("Informe o cliente");
        return;
    }

    pedidos.push({
        cliente,
        pizza,
        status:"Recebido"
    });

    salvarDados();
    atualizarTela();
}

function atualizarTela(){

    const listaClientes =
    document.getElementById("listaClientes");

    listaClientes.innerHTML = "";

    clientes.forEach(cliente => {

        listaClientes.innerHTML += `
            <li>
                ${cliente.nome} - ${cliente.telefone}
            </li>
        `;
    });

    const listaPedidos =
    document.getElementById("listaPedidos");

    listaPedidos.innerHTML = "";

    pedidos.forEach(pedido => {

        listaPedidos.innerHTML += `
            <li>
                ${pedido.cliente}
                - ${pedido.pizza}
                - ${pedido.status}
            </li>
        `;
    });
}

atualizarTela();