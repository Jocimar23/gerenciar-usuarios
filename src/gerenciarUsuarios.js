const usuarios = ['Mathues', 'Jocimar', 'Marcos', 'Lucas', 'Joao']; 

function retornarUsuarios(){
    return usuarios;
}

function adicionarNovoUsuario(nome){
    usuarios.push(nome);
}

module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario
}