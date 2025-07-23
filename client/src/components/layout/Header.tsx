import React from 'react'

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md shadow-md flex justify-between items-center">
      <nav className="max-w-6xl mx-auto px-6 py-4">
        <ul className="flex flex-wrap justify-center md:justify-between items-center gap-8 text-white text-base md:text-lg font-medium tracking-wide">
          <li className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">Home</li>
          <li className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">Projects</li>
          <li className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">Skills</li>
          <li className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">About</li>
          <li className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">Contact</li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
