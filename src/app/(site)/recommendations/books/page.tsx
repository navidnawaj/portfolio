import { redirect } from "next/navigation";

export default function BooksRecommendationsRedirect() {
  redirect("/recommendations/games");
}
