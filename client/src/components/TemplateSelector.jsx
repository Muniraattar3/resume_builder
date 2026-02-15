import React, { useState } from 'react'
import { Layout, Check } from 'lucide-react'

const TemplateSelector = ({ selectedTemplate, onChange }) => {
  const [isOpen, setIsOpen] = useState(false)

  const templates = [
    {
      id: 'classic',
      name: 'Classic',
      preview:
        'A traditional resume design featuring well-defined sections and professional fonts',
    },
    {
      id: 'modern',
      name: 'Modern',
      preview:
        'A polished design that uses color strategically with modern styling',
    },
    {
      id: 'minimal-image',
      name: 'Minimal Image',
      preview:
        'A clean layout with minimal visual elements and a focus on content',
    },
    {
      id: 'minimal',
      name: 'Minimal',
      preview: 'A simple, elegant layout built around your content',
    },
  ]

  return (
    <div className="relative">
      {/* Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-sm text-blue-600
        bg-gradient-to-br from-blue-50 to-blue-100
        ring-1 ring-blue-300 hover:ring-blue-400
        transition-all px-3 py-2 rounded-lg"
      >
        <Layout size={14} />
        <span className="max-sm:hidden">Template</span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full right-0 w-72 p-3 mt-2 space-y-3 z-10
        bg-white rounded-md border border-gray-300 shadow-sm">
          {templates.map(template => (
            <div
              key={template.id}
              onClick={() => {
                onChange(template.id)
                setIsOpen(false)
              }}
              className={`relative cursor-pointer border rounded-md p-3 transition-all
                ${
                  selectedTemplate === template.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400 hover:bg-gray-100'
                }`}
            >
              {/* Check icon */}
              {selectedTemplate === template.id && (
                <div className="absolute top-2 right-2">
                  <div className="size-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                </div>
              )}

              <h4 className='font-medium text-gray-800'>{template.name}</h4>
              <div className='mt-2 p-2 bg-blue-50 rounded text-xs text-gray-500 italic'>{template.preview}</div>
                
            
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TemplateSelector
