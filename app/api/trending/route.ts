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

    console.log("Trending Topics Response:", response.data); // Log the response for debugging

    const trendingTopics = Array.isArray(response.data.articles) ? response.data.articles.map((topic: any, index: number) => ({
      id: `${index + 1}`,
      title: topic.title,
      category: topic.source.name, // Assuming category is derived from the source
    })) : []; // Fallback to an empty array if the response is not as expected

    return NextResponse.json(trendingTopics);
  } catch (error) {
    console.error("Error fetching trending topics:", error);
    return NextResponse.json({ error: "Failed to fetch trending topics" }, { status: 500 });
  }
}
