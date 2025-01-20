import { NextResponse } from "next/server"
import axios from "axios"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")

  if (!query) {
    return NextResponse.json({ error: "Query parameter is required" }, { status: 400 })
  }

  try {
    const response = await axios.get("https://newsapi.org/v2/everything", {
      params: {
        q: query,
        apiKey: process.env.NEWS_API_KEY,
        language: "en",
      },
    })

    const news = response.data.articles.map((article: any, index: number) => ({
      id: `${index + 1}`,
      title: article.title,
      description: article.description,
      url: article.url,
      urlToImage: article.urlToImage,
      publishedAt: article.publishedAt,
      source: {
        name: article.source.name,
      },
    }))

    return NextResponse.json(news)
  } catch (error) {
    console.error("Error searching news:", error)
    return NextResponse.json({ error: "Failed to search news" }, { status: 500 })
  }
}

