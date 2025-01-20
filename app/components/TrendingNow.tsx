"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { TrendingUp } from "lucide-react"

interface TrendingTopic {
  id: string
  title: string
  category: string
}

export default function TrendingNow() {
  const [trendingTopics, setTrendingTopics] = useState<TrendingTopic[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTrendingTopics() {
      try {
        const response = await fetch("/api/trending")
        const data = await response.json()
        setTrendingTopics(data)
        setLoading(false)
      } catch (error) {
        console.error("Error fetching trending topics:", error)
        setLoading(false)
      }
    }

    fetchTrendingTopics()
  }, [])

  if (loading) {
    return <div className="text-center text-gray-600 dark:text-gray-400">Loading trending topics...</div>
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
      <ul className="space-y-2">
        {trendingTopics.map((topic) => (
          <li key={topic.id}>
            <Link
              href={`/topic/${topic.id}`}
              className="flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              <TrendingUp className="w-4 h-4 mr-2 text-blue-600 dark:text-blue-400" />
              <span>{topic.title}</span>
              <span className="ml-auto text-xs text-gray-500 dark:text-gray-400">{topic.category}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

