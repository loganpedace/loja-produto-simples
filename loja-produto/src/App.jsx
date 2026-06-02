import CardProduto from './components/CardProduto'
import styled from '@emotion/styled'

// Emotion styled aplicado no container principal e nos titulos
const Container = styled.div`
  font-family: 'Inter', sans-serif;
  background-color: #f8f9fa;
  padding: 32px;
  min-height: 100vh;
`

// Estilo Emotion aplicado no título principal
const Titulo = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 24px;
  color: #212529;
`

// Estilo Emotion aplicado na lista de produtos (Cards)
const ListaProdutos = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
`

// Array com os produtos da loja
const produtos = [
  { id: 1, nome: "Notebook", preco: 5000.5 },
  { id: 2, nome: "Mouse", preco: 150.7 },
  { id: 3, nome: "Computador", preco: 8500.9 },
  { id: 4, nome: "Teclado", preco: 250.0 },
  { id: 5, nome: "Monitor", preco: 1200.3 },
  { id: 6, nome: "Headset", preco: 300.2 }
]

// Renderiza a aplicação
function App() {
  return (
    <Container>
      <Titulo>Loja de Produtos de Computadores</Titulo>
      <ListaProdutos>
      {produtos.map(produto => (
        <CardProduto key={produto.id} nome={produto.nome} preco={produto.preco} />
      ))}
      </ListaProdutos>
    </Container>
  )
}

export default App
