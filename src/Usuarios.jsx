import {useState} from 'react'
import './Usuarios.css'

export default function Usuarios() {
  return (
    <div className="container-principal"> 
      <div className="card-login">
        <p id='nome'>Login</p>
        <input type="text" placeholder='Nome' />
        <input type="email" placeholder='Email' />
        <input type="password" placeholder='Senha' />
        <input type="password" placeholder='Confirmar Senha' />
        <button>Entrar</button>
      </div>
    </div>
  )
}