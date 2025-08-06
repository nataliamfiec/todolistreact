import React from 'react'

const ToDoList = () => {
    
    const [tarefa, setTarefa] = React.useState("");
    const [tarefas, setTarefas] = React.useState([]);

    const removeTarefa = (evento,i) => {
        const novasTarefas = [...tarefas]
        novasTarefas.splice(i,1)
        setTarefas(novasTarefas);
    }

    const adicionaTarefa = () => {
        const texto = "";


        setTarefas([...tarefas, texto])
    }

    


  
  
    return (
    <div>
        <h1>Lista de Tarefas</h1>

        <input type="text"></input>
        <button>Adicionar</button>

        <ul>
            {tarefas.map((tarefa, i) => 

                <li key={i}><button onClick={(e)=> removeTarefa(e,i)}>Remover</button></li>           
            
            )}
        </ul>


        
        

        
    </div>
  )
}

export default ToDoList
