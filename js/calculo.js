/**
 * @author Vitor Cruz <vitor.lima.dev@gmail.com>
 * @version 1.0.0
 * @since 02.09.2025
 * @param {number} distancia 
 * @param {number} consumo 
 * @param {number} preço 
 * @returns {number}
 * 
 */

export function litrosNecessarios(distancia, consumo, preço) {

    if (distancia <= 0) {
        throw new Error('Distancia deve ser maior que 0')
    }

    if (distancia > 10000) {
        throw new Error('Distancia deve ser menor que 10000')
    }

    if (consumo <= 0) {
        throw new Error('Consumo deve ser maior que 0')
    }

    if (consumo > 20) {
        throw new Error('Consumo deve ser menor que 20')
    }

    if (preço <= 0) {
        throw new Error('Preço deve ser maior que 0')
    }

    if (preço > 8) {
        throw new Error('Preço deve ser menor que 8 reais')
    }

    let litros = distancia / consumo

    let custo = litros * preço

    return custo

}

/**
 * 
 * @param {number} custo 
 * @returns {texto: string, classe: string}
 */

export function classificarPreço(custo) {

    if (typeof custo !== 'number' || isNaN(custo)) {

        throw new Error('O valor deve ser um número')
    }

    switch (true) {
        case custo < 100:
            return{
                texto: 'Custo Baixo',
                classe: 'custo-baixo' //verde
            }
        case custo > 100 && custo <= 300:
            return{
                texto: 'Custo Médio',
                classe: 'custo-medio' //amarelo
            } 
        
        default:
            return{
                texto: 'Custo Alto',
                classe: 'custo-alto' //vermelho
            }
    }

}