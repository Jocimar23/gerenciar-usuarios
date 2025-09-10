const usuarios = [ 
{
    nome: 'Matheus',
    email: 'matheus@gospel.com'
},
{
    nome: 'Marcos',
    email: 'marcos@gospel.com'
},
{
    nome: 'Lucas',
    email: 'lucas@gospel.com'
},
{
    nome: 'João',
    email: 'joao@gospel.com'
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