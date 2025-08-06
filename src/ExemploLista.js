import React from 'react'

const ExemploLista = () => {
  const [lista, setLista] = React.useState([1,5,4])
    
    const removeElemento = (ev) => {
        const novaLista = [...lista]
        novaLista.splice(0, 1)
        setLista(novaLista)
    }

    const adicionaRandom = () => {
        const num = Math.ceil(Math.random() * 10) % 10;
        // const novaLista = [...lista]
        // novaLista.splice(novaLista.length, 0, num)
        // setLista(novaLista);
        setLista([...lista, num]);
    }

    const modificaElementoParaZero = (ev,num) => {
        const novaLista = [...lista]
        novaLista.splice(num, 1, 0)
        setLista(novaLista);
    }



    return (
    <div>
        {/* Resolve o que tem dentro das chaves antes de montar o template */}
        <ul>
            {lista.map((el,i) => <li key={i}
            onClick={(ev => removeElemento(ev, i))}
            on
            > {i}-{el} </li> )} 
        </ul>

        <button onClick={adicionaRandom}> Adiciona</button>

    </div>
  )
}

export default ExemploLista
