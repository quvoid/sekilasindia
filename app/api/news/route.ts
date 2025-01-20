import { NextResponse } from "next/server";
import axios from "axios";

export async function GET() {
  try {
    const response = await axios.get("https://newsapi.org/v2/top-headlines", {
      params: {
        country: "us",
        apiKey: "30ab448986cc4748be31108b9964f0c9", // Updated API key
      },
    });

    console.log("News Response:", response.data); // Log the response for debugging

    const news = Array.isArray(response.data.articles) ? response.data.articles.map((article: any, index: number) => ({
      id: `${index + 1}`,
      title: article.title,
      description: article.description,
      url: article.url,
      urlToImage: article.urlToImage,
      publishedAt: article.publishedAt,
      source: {
        name: article.source.name,
      },
    })) : []; // Fallback to an empty array if the response is not as expected

    return NextResponse.json(news);
  } catch (error) {
    console.error("Error fetching news:", error);
    return NextResponse.json({ error: "Failed to fetch news" }, { status: 500 });
  }
}
