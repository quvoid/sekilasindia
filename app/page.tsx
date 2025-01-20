import NewsFeed from "./components/NewsFeed"
import TrendingNow from "./components/TrendingNow"

export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-200">Latest News</h1>
        <NewsFeed />
      </div>
      <div>
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Trending Now</h2>
        <TrendingNow />
      </div>
    </div>
  )
}

