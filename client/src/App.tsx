import React from 'react'
import Home from '@/page/Home'
import Layout from './components/layout/Layout'
import Header from './components/layout/Header'
const App = () => {
  return (
    <div className="mainBackground ">
      <div>
      <Header />
        <Home />
        <Layout />
      </div>
      
    </div>
  )
}

export default App