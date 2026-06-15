const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//capturando o evento de submit
formDados.addEventListener('submit', (evt)=> {
    evt.preventDefault()

    const form_num = new  FormData(formDados)

    let codigo  = (form_num.get('codigo'))
    let senha = (form_num.get('senha'))

    // Definindo os dados válidos
    const codigoValido = 'ABCD1234';
    const senhaValida = '1234';

    // Validando acesso
    if (codigo === codigoValido && senha === senhaValida) {
        divResultado.innerHTML = 'ACESSO PERMITIDO';
    } else {
        divResultado.innerHTML = 'ACESSO NEGADO';
    }
})

formDados.addEventListener('reset', () => {
    divResultado.innerHTML = '';
});