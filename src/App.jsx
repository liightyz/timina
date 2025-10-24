import React from "react";
import { Link } from "react-router-dom";
import "./App.css";
import Github from './assets/github.svg'
import Instagram from './assets/intagram.svg'
import Google from './assets/google.svg'



function App() {
  return (
    <>
      <div>
    {/* incio login */}
    <h1>Login</h1>
    <input type="Usuário" />
    <br />
    <br />
    <input type="Senha" />
    <checkbox>
      <a href="#"></a>
      </checkbox>
      <a href="#"></a>
      <button>logar</button>
      {/* fim login usuario */}
      {/* inicio logar com */}
      <p>logar com</p>
      <div>
        <img src={Google} alt="google" />
        <img src={Github} alt="" />
        <img src={Instagram} alt="" />
        <small>
          não tem conta? 
          <Link to="/cadastro"> Cadastrar</Link>
        </small>
        {/* fim logar com */}
        </div>
    
    </div>
  
    </>
  );
}

export default App;
