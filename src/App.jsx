import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Activos from './Components/Activos'
import Header from './Components/Header'
import Monitorizados from './Components/Monitorizados'
import Footer from './Components/Footer'
import Tablero from './Components/Tablero'

function App() {

  return (
    <div id="root">
      <Header />
        <div className="container my-4">
          <Activos />
          <div className="row my-4">
            <button type="button" className="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#exampleModal"><b>AGREGAR MONITOR +</b> </button>
          </div>
          <Tablero/>
      </div>
      <Footer />
    </div>
  )
}

export default App
