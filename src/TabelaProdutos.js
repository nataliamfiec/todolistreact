import React from 'react'
import ProdutoLinha from './ProdutoLinha'
// COMPONENTE DE ESTADO
const TabelaProdutos = () => {
   
    const inicial = [
        {nome: "208",marca: "Peugeot",preco: 50},
        {nome: "i30",marca: "Hyundai",preco: 45},
        {nome: "s10",marca: "Chevrolet",preco: 110}
    ]

    const [produtos, setProdutos] = React.useState(inicial)

    const deletaEntrada = (i) => {
        const listaAtual = [...produtos]
        listaAtual.splice(i,1)
        setProdutos(listaAtual)
    }

  return (
    <div>
       <h1>Tabela de Produtos</h1>
       
        <table>
            <thead>
                <tr>
                    <th>Nome</th>
                    <th>Marca</th>
                    <th>Preço</th>
                    
                </tr>
            </thead>
            <tbody>
               {produtos.map((produto,i) => <ProdutoLinha nome={produto.nome} marca={produto.marca} preco={produto.preco} deleta={() => deletaEntrada(i)} />)}
            </tbody>        
            
            
        </table>
        
        
    
    </div>
  )
}

export default TabelaProdutos