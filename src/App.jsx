import { useState } from 'react'
import './App.css'
import BasicForm from './components/BasicForm'
import RHFForm from './components/RHFForm'

function App() {

  return (
    <>
      <div style={{ padding: 24 }}>
        {/* <BasicForm /> */}
        <RHFForm/>
      </div>
    </>
  )
}

export default App
