import React from 'react'
import { Zap, Briefcase } from 'lucide-react'

function GigFlowLogo({ className = 'w-8 h-8' }) {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        {/* Briefcase icon */}
        <Briefcase className={`${className} text-teal-600`} strokeWidth={1.5} />
        {/* Lightning bolt accent */}
        <Zap 
          className="absolute -bottom-1 -right-1 w-4 h-4 text-purple-600 fill-purple-600" 
          strokeWidth={2}
        />
      </div>
      <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-brand">
        GigFlow
      </span>
    </div>
  )
}

export default GigFlowLogo
