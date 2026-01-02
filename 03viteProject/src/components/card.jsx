import React, { useActionState } from 'react'

function Card({username}) {
    
    
    
    return (
         <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-80 rounded-xl bg-white p-6 shadow-lg">
        
        <h2 className="text-xl font-semibold text-gray-800">
          Card Title
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          This is a simple card created using Tailwind CSS.
        </p>

        <button className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition">
          {username}
        </button>

      </div>
    </div>
    )
}

export default Card
