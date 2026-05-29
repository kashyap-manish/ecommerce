import React from 'react'
import { Link } from 'react-router-dom'

export default function HeroSection({title}) {
    return (
        <>
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">{title}</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item">
                        <Link to="/" className='text-white'>Home</Link>
                        </li>
                    <li className="breadcrumb-item">{title}</li>
                </ol>
            </div>

        </>
    )
}
