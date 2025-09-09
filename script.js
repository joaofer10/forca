// enquanto (while)

let num = 10

// enquanto condição for verdadeira
while (num >= 6) {
    console.log('aprovado')
    num = Number(prompt('digite um numero'))
}
console.log('reprovado')

// sorveteria gelada

let cont = 's'
let ped = ''

while (cont === 's') {
    let nv = prompt('digite o sabor do pedido')
    // acumulando
    ped = ped + '\n' + nv
    cont = prompt('continuar? (s/n)')
}
console.log('seu pedido: ' + ped)