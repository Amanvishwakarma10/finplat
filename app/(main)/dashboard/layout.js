import React, { Suspense } from 'react'
import Dashboard from './page'
import { BarLoader } from 'react-spinners'

const layout = ({ children }) => {
    return (
        <div className='px-5'>
            <h1 className='text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600 tracking-tighter pr-2 pb-2'>Dashboard</h1>
            <Suspense fallback={<BarLoader className='mt-4 width={"100%"} color="#9333ea"'/>}>
                <Dashboard />
            </Suspense>
        </div>
    )
}

export default layout
