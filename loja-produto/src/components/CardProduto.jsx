import { useState } from 'react'
import styled from '@emotion/styled'


// Emotion styled aplicado nos Cards
const Card = styled.div`
    border: 1px solid #dee2e6;
    border-radius: 8px;
    padding: 16px;
    margin: 16px;
    width: 200px;
    display: flex;
    flex-direction: column;
    gap: 12px;
`

// Estilo nos nomes dos produtos
const Nome = styled.h2`
    font-size: 1rem;
    margin: 0;
`

// Estilo nos preços do produtos
const Preco = styled.p`
    font-size: 1.5rem;
    margin: 0;
    color: #28a745;
`

// Estilo no botão adicionar ao carrinho (Cor cinza quando não está no carrinho, Verde quando foi adicionado)
const Botao = styled.button`
    background-color: ${({ adicionado }) => adicionado ? '#198754' : '#6c757d'};
    color: white;
    border: none;
    border-radius: 4px;
    padding: 8px 16px;
    cursor: pointer;
`

// Função para adicionar itens ao carrinho
function CardProduto({ nome, preco }) {
    const [adicionado, setAdicionado] = useState(false)
    // Renderiza os cards dos produtos na tela
    return (
        <Card>
            <Nome>{nome}</Nome>
            <Preco>R$ {preco.toFixed(2)}</Preco>
            <Botao adicionado={adicionado} onClick={() => setAdicionado(!adicionado)}>
                {adicionado ? 'Adicionado ao Carrinho ✅' : 'Adicionar ao Carrinho'}
            </Botao>
        </Card>
    )
}

export default CardProduto
