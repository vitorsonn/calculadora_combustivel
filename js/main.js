import { litrosNecessarios, classificarPreço } from "./calculo.js";

const form = document.getElementById('formCalc')
const resultado = document.getElementById('resultado')

form.addEventListener('submit', (event) => {

    event.preventDefault()

    const distancia = document.getElementById('distancia').value
    const consumo = document.getElementById('consumo').value
    const preço = document.getElementById('preço').value


    form.addEventListener('reset', () => {
        //limpando o conteúdo do resultado
        resultado.textContent = ''
        resultado.className = ''
    })

    try {
        const custo = litrosNecessarios(distancia, consumo, preço)
        const {texto, classe} = classificarPreço(custo)
        resultado.textContent = `Custo da viagem: R$${custo.toFixed(2)} - ${texto}`
        resultado.className = classe
    
    }

    catch (error) {
        resultado.textContent = `❌Erro: ${error.message}`
    }

})