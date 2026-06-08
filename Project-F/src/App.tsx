import React from 'react'
import { BrowserRouter as Router, Routes,Route } from 'react-router-dom';
import Login from './Pages/Login'
import Register from './Pages/Register';
import Task from './Pages/Task';

const App = () => {

  
  return (    
      <Router>
      <div>
        <Routes>
          <Route path="/" element={<Login/>} />
          <Route path='/register' element={<Register/>} />
          <Route path='/task' element={<Task/>}/>
        </Routes>
      </div>
    </Router>
  )
}

export default App
