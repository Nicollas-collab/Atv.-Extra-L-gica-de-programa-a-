const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//capturando o evento de submit
formDados.addEventListener('submit', (evt)=> {
    evt.preventDefault()

    const form_num = new  FormData(formDados)

    let numero = parseFloat(form_num.get('numero'))
    
 if (numero % 3 === 0 && numero % 7 === 0) {
        divResultado.innerHTML = `<p>O número ${numero} é divisível por 3 e por 7.</p>`;
    } else {
        divResultado.innerHTML = `<p>O número ${numero} não é divisível por 3 e por 7.</p>`;
    }

})