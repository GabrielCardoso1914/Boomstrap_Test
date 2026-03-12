function salvarUsuario(){
    const nome = document.getElementById("Nome").value;
    const idade = document.getElementById("Idade").value;

    const usuario = {
        nome: nome,
        idade: idade
    };
    const usuarios = buscarUsuarios();
    usuarios.push(usuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    
    document.getElementById("Nome").value = "";
    document.getElementById("Idade").value = "";
    
    carregarUsuarios();
}
function buscarUsuarios(){
    const usuarios = localStorage.getItem("usuarios");
    return usuarios ? JSON.parse(usuarios) : [];
}
function carregarUsuarios(){
    const ul = document.getElementById("listaUsuarios");

    const usuarios = buscarUsuarios();

    usuarios.forEach(usuario => {
        const li = document.createElement("li");
        li.textContent = `Nome: ${usuario.nome}, Idade: ${usuario.idade}`;
        ul.appendChild(li);
    });
}
window.onload = carregarUsuarios;