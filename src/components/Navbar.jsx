import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
       <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
           <div className="flex items-center gap-3">
              <div className="bg-blue-600 text-white w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl">
                G
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Gatimaan Computer</h1>
                <p className="text-xs text-gray-600">Invoice Management</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
             <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Invoices</Link>
            </div>

           
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
