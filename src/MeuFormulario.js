import React from 'react'
import api from './api'

export const MeuFormulario = () => {

    const [contador, setcontador] = React.useState(0)
   
    
    const [form, setForm] = React.useState({nome:'', email:'', password:''}) //objeto

    // previne que o React atualize a pagina ao enviar um form e perca as infos que estão no browser. Sempre é necessário criar essa função para prevenir o comportamento padrão do HTML. 
    const enviaServidor =  async (e) => {
        e.preventDefault()  
        console.log(form)  

        try{
            const resposta = await api.post("/usuarios", form);
            console.log(resposta)
        }catch(err){
            console.log(err)
        }
        
        //Sem async await
        //api.post("/usuarios", form)
        //.then (data => console.log(data))
        //.catch(err => console.log(err))
    }

    const handleForm = (e) => {
      //console.log({ [e.target.name] : e.target.value}) //objeto javascript (json) tem que ter colchets abraçando a chave, para ele resolver a variavel
      setForm({...form, [e.target.name] : e.target.value})
       
    }


  return (
    <div>

        {/* <button onClick={() => setcontador(c => c + 1)}>Valor {contador}</button> */}

        <form onSubmit={enviaServidor}>
            <div>
                <label htmlFor='nome'>Nome</label> {/*titulo do input*/}            
                <input id='nome' name='nome' type='text' value={form.nome} onChange={handleForm}/> {/*Sempre definir o value com a variavel criada e o onChange para alterar o estado do input de acordo com a alteração*/}                
            </div> 
            <div> 
                <label htmlFor='email'>Email</label>
                <input id='email' name='email' type='email' value={form.email} onChange={handleForm}/>                
            </div>  
            <div> 
                <label htmlFor='password'>Senha</label>
                <input id='password' name='password' type='password' value={form.password} onChange={handleForm}/>                
            </div>  
            <button>Submeter Form</button>
        </form>

    </div>
  )
}
