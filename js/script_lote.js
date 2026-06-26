//PEGANDO ELEMENTOS DO DOM
const formLote = document.querySelector('#formLote')
const listaLotes = document.querySelector('#listaLotes')

//CRIANDO ARRAY lotes
const lotes = []

//VALOR DO METRO QUADRADO
const valorMetro = 550

//CAPTURAR EVENTO SUBMIT
formLote.addEventListener('submit', (evt) => {

    //CANCELAR ENVIO DO FORMULÁRIO
    evt.preventDefault()

    //CRIAR OBJETO FORMDATA
    const dadosFormLote = new FormData(formLote)

    //CRIAR OBJETO LITERAL
    const lote = {

        descricao: dadosFormLote.get('descricao'),
        comprimento: Number(dadosFormLote.get('comprimento')),
        largura: Number(dadosFormLote.get('largura'))

    }

    //CHAMAR FUNÇÃO
    addLote(lote)

    //LIMPAR FORMULÁRIO
    formLote.reset()

})

//FUNÇÃO ADICIONAR LOTE
const addLote = (objLote) => {

    objLote.area = objLote.comprimento * objLote.largura

    objLote.valorLote = objLote.area * valorMetro

    if(objLote.valorLote <= 20000){

        objLote.adicional = "Isento"

    }

    else if(objLote.valorLote <= 100000){

        objLote.adicional = "5%"

    }

    else if(objLote.valorLote <= 500000){

        objLote.adicional = "10%"

    }

    else if(objLote.valorLote <= 1000000){

        objLote.adicional = "15%"

    }

    else{

        objLote.adicional = "20%"

    }

    //ADICIONAR NO ARRAY
    lotes.push(objLote)

    //LISTAR LOTES
    listLotes()

}

//FUNÇÃO LISTAR LOTES
const listLotes = () => {

    //LIMPAR DIV
    listaLotes.innerHTML = ''

    //PERCORRER ARRAY
    lotes.forEach((elem, i) => {

        listaLotes.innerHTML += `

        <div class="card">

            <p><strong>${i + 1} - ${elem.descricao}</strong></p>

            <p>Comprimento: ${elem.comprimento} m</p>

            <p>Largura: ${elem.largura} m</p>

            <p>Área: ${elem.area} m²</p>

            <p>Valor do lote: R$ ${elem.valorLote.toFixed(2).replace('.', ',')}</p>

            <p>Valor adicional: ${elem.adicional}</p>

        </div>

        <br>

        `

    })

}