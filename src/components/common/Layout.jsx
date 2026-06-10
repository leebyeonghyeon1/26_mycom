import Navbar from './Navbar'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-[1200px] mx-auto px-5 md:px-10 py-8">
        {children}
      </main>
    </div>
  )
}
