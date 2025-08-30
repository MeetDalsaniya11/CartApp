import React, { useEffect, useState } from 'react'
import Header from './component/Header'
import "./App.css"
import Home from './component/Home'
import Cart from './component/Cart'
import {Routes,Route} from 'react-router-dom'
import productList from './component/data'
import Contact from './component/Contact'
import About from './component/About'
import LoginSignUp from './component/LoginSignUp'



function App() {

  const [productId , setProductId] = useState('');
  const [cartAllProduct , SetCartAllProduct] = useState([])

  useEffect(()=>{
    const filteredObject = productList.filter(
      (product) => product.id == productId
    )
    SetCartAllProduct([...cartAllProduct , ...filteredObject])
  },[productId]);

  

  return (
    <>
    <Header cartAllProduct={cartAllProduct}/>

        <Routes>
          <Route path="/" element={<Home setProductId={setProductId}/>}></Route>
          <Route path="/Cart" element={<Cart cartAllProduct={cartAllProduct} SetCartAllProduct={SetCartAllProduct} />}></Route>
          <Route path="/Contact" element={<Contact/>}></Route>
          <Route path='/About' element={<About/>}></Route>
          <Route path='/LoginSignUp' element={<LoginSignUp/>}></Route>
        </Routes>
         
  
    
    </>
  )
}

export default App
