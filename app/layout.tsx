import './globals.css'
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: 'TinyLink',
  description: 'A tiny URL shortener'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <Toaster position="top-right" />
        <header className="bg-white border-b shadow-sm">
          <div className="max-w-4xl mx-auto p-4 flex items-center justify-between">
            <h1 className="text-xl font-bold tracking-tight">TinyLink</h1>
            <nav className="space-x-4">
              <a href="/" className="text-sm hover:text-indigo-600 transition">Dashboard</a>
            </nav>
          </div>
        </header>
        <main className="max-w-4xl mx-auto p-4">{children}</main>
      </body>
    </html>
  )
}
