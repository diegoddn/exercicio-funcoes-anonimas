// Crie uma arrow function chamada calcularPrecoComDesconto que recebe:

// precoOriginal: preço inicial de um produto
// desconto: porcentagem de desconto.

// A função deve retornar o preço final após aplicar o desconto, arredondado para duas casas decimais.

const calcularPrecoComDesconto = (precoOriginal, desconto) => {
    const precoFinal = precoOriginal - (precoOriginal * (desconto/100))
    return precoFinal.toFixed(2)
} 
console.log(calcularPrecoComDesconto(100, 20))