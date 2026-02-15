import React from 'react'
import ClassicTemplate from './templates/ClassicTemplate.jsx'
import ModernTemplate from './templates/ModernTemplate.jsx';
import MinimalImageTemplate from './templates/MinimalImageTemplate.jsx';
import MinimalTemplate from './templates/MinimalTemplate.jsx';



const ResumePreview = ({data, template, accent_color, classes =""}) => {
 
     const renderTemplate = () => {
        switch(template){
            case "modern":
            return <ModernTemplate data={data} accent_color={accent_color} />;
    case "minimal":
        return <MinimalTemplate data={data} accent_color={accent_color} />;
       
        case "minimal-image":
        return <MinimalImageTemplate data={data} accent_color={accent_color} />;
       default:
        return <ClassicTemplate data={data} acce nt_color={accent_color} />;
        }
    }
    return (
    <div className='w-full bg-gray-100'>
      <div id="resume-preview" className={`border border-gray-300 print:shadow-none print:border-none ${classes}`}>
{renderTemplate()}
      </div>
      <style>
        {`@page {
        size: letter;
        margin:0;
        }
        @media print {
        html, body{
        width: 8.5in;
        height: 11in;
        overflow: hidden;
        }
        body *{
        visibility: hidden;
        }
        #resume-preview, #resume-preview *{
        visibility: visible;
        }
        #resume-preview{
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: auto;
        margin:0;
        padding:0;
        box-shadow: none !important;
        border: none !important;
        }
        }   
      `}
        </style>
    </div>
  )
}

export default ResumePreview
