import React from 'react'
import PropTypes from 'prop-types'

const FilhoRebelde = props => {
  return (
    <div>
        FilhoRebelde
        <br/>
        <button onClick={() => props.pegaGrana(conta => conta -20)}>Pega a Grana do Pai</button>
    </div>
  )
}

FilhoRebelde.propTypes = {}

export default FilhoRebelde