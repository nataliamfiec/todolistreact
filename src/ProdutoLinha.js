import React from 'react'


const ProdutoLinha = props => {
  return (
    
    // Não tem estado nenhum, só tem exibição
    <tr>
        <td>{props.nome}</td>
        <td>{props.marca}</td>
        <td>{props.preco}</td>
        <td><button onClick={()=> props.deleta()}>Deletar</button></td>
    </tr>

    
   
  

  )
}



export default ProdutoLinha