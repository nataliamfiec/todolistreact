import PropTypes from 'prop-types'
import React from 'react';
import Filho from './Filho';
import FilhoRebelde from './FilhoRebelde';


const Pai = props => {

    const [conta, setConta] = React.useState(100)

    return (
    <div>

        {props.nome}
        <br/>
        <Filho>
            <button onClick={() => setConta(conta => conta - 10)}>Tira 100</button>
        </Filho>
        <br/>
            <FilhoRebelde pegaGrana={setConta}/>
        <br/>

        {conta}
       
    </div>
  )
}


Pai.propTypes = {
    nome: PropTypes.string.isRequired
}

export default Pai

