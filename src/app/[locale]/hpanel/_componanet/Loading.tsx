import React from 'react'

const Loading = () => {
    return (
        <div className="h-[calc(100vh-100px)] bg-gray-50 flex items-center justify-center">
            <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="mt-4 text-gray-600">Loading...</p>
            </div>
        </div>
    )
}

export default Loading