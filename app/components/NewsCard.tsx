import Image from "next/image"
import { formatDistanceToNow } from "date-fns"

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

export default function NewsCard({ news }: { news: NewsItem }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <div className="md:flex">
        <div className="md:flex-shrink-0">
          <Image
            src={news.urlToImage || "/placeholder.svg"}
            alt={news.title}
            width={200}
            height={150}
            className="h-48 w-full object-cover md:w-48"
          />
        </div>
        <div className="p-6">
          <div className="uppercase tracking-wide text-sm text-blue-600 dark:text-blue-400 font-semibold">
            {news.source.name}
          </div>
          <a
            href={news.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-1 text-lg leading-tight font-semibold text-gray-900 dark:text-gray-100 hover:underline"
          >
            {news.title}
          </a>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{news.description}</p>
          <div className="mt-4 flex items-center">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
              {formatDistanceToNow(new Date(news.publishedAt), { addSuffix: true })}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

