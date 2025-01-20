"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import NewsCard from "../components/NewsCard"

interface NewsItem {
  id: string
  title: string
  description: string
  url: string
  urlToImage: string
  publishedAt: string
  source: {
    name: string
  }
}

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
      const data = await response.json()
      setResults(data)
      setLoading(false)
    } catch (error) {
      console.error("Error searching news:", error)
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-200">Search News</h1>
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex items-center border-b border-gray-300 dark:border-gray-700 py-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for news..."
            className="appearance-none bg-transparent border-none w-full text-gray-700 dark:text-gray-300 mr-3 py-1 px-2 leading-tight focus:outline-none"
          />
          <button
            type="submit"
            className="flex-shrink-0 bg-blue-500 hover:bg-blue-700 border-blue-500 hover:border-blue-700 text-sm border-4 text-white py-1 px-2 rounded"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </form>
      {loading ? (
        <div className="text-center text-gray-600 dark:text-gray-400">Searching...</div>
      ) : (
        <div className="space-y-6">
          {results.map((item) => (
            <NewsCard key={item.id} news={item} />
          ))}
        </div>
      )}
    </div>
  )
}

