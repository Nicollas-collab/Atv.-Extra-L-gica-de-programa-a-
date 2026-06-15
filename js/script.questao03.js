const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//capturando o evento de submit
formDados.addEventListener('submit', (evt)=> {
    evt.preventDefault()

    const form_num = new  FormData(formDados)

    let nome = (form_num.get('nome'))
    let valor = (form_num.get('valor'))

    let calculo 

    if (valor < 10) {
         calculo = valor * 1.70;
    } else if (valor >= 10 && valor < 30) {
        calculo = valor * 1.50;
    } else if (valor >= 30 && valor <= 50) {
        calculo = valor * 1.40;
    } else {
        calculo = valor * 1.30;
    }

    divResultado.innerHTML = `Produto:${nome},Valor da venda:R$ ${calculo.toFixed(2)}`;
});