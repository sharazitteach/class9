import React from 'react'

const page = () => {
  return (
    <div>
      <main className="min-h-screen flex flex-col items-center justify-center bg-blue-50 text-center p-6">
      <h1 className="text-4xl font-bold mb-6">Explore The World</h1>
      <p className="mb-8 text-gray-700">Discover amazing destinations and adventures.</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <img src="/shari.jpg" alt="Beach" className="rounded-lg shadow" />
        <img src="/shari.jpg" alt="Mountain" className="rounded-lg shadow" />
        <img src="/shari.jpg" alt="City" className="rounded-lg shadow" />
      </div>
    </main>
    </div>
  )
}

export default page
