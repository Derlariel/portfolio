import React from 'react'
import Header from './Header'
import About from '@/page/About'
import Project from '../sections/Project'
import Skills from '../sections/Skills'
const Layout = () => {
  return (
    <div>
      <Header />
      <About />
      <Project />
      <Skills />
    </div>
  )
}

export default Layout