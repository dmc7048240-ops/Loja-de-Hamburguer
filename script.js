const forheach = document.querySelector(".tudos")
const bottonMap = document.querySelector(".desconto")
const bottonReduce = document.querySelector(".sumar")
const filtrar = document.querySelector(".filtrear")
const ul = document.querySelector("#lista")



function mostraTudo(produdes){
    let miLi =""

    produdes.forEach((item) =>{
        miLi+= `
        <li>
            <img src=${item.src}>
            <p>${item.name}</p>
            <p>R$ ${item.price.toFixed(2)}</p>
        </li>
        `

    })
    
    ul.innerHTML = miLi
}

function descontando(){
    const des = menuProducs.map(item =>({
        ...item,
        price: item.price * 0.9
    }))
    mostraTudo(des)
    
}

function sumados(){

    const sum = menuProducs.reduce((acc, item) => {
        return acc + item.price
    },0)

    ul.innerHTML = `<li>
               <p>O valor total e: R$ ${sum.toFixed(2)}</p>
    </li>`
}
function frito(){
    const filtro = menuProducs.filter(item =>  item.vegetal 

    )

    mostraTudo(filtro);
}




forheach.addEventListener("click", () => mostraTudo(menuProducs))
bottonMap.addEventListener("click", descontando)
bottonReduce.addEventListener("click", sumados)
filtrar.addEventListener("click", frito)