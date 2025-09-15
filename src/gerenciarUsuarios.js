const usuarios = [ 
{
    nome: 'Matheus',
    email: 'matheus@gospel.com',
    idade: 19
},
{
    nome: 'Marcos',
    email: 'marcos@gospel.com',
    idade: 40
},
{
    nome: 'Lucas',
    email: 'lucas@gospel.com',
    idade: 32
},
{
    nome: 'João',
    email: 'joao@gospel.com',
    idade: 43
}
]

//const usuarios = ['Mathues', 'Jocimar', 'Marcos', 'Lucas', 'Joao']; 

function retornarUsuarios(){
    return usuarios;
}

function adicionarNovoUsuario(usuario){
    usuarios.push(usuario);
}

module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario
}