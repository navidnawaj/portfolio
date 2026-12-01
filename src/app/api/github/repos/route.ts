import { NextResponse } from "next/server";
import { SOCIALS } from "@/constant";

export interface GitHubRepo {
    id: number;
    name: string;
    full_name: string;
    html_url: string;
    description: string | null;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    updated_at: string;
    fork: boolean;
}

const FALLBACK_REPOS: GitHubRepo[] = [
    {
        id: 1,
        name: "hybrid-crowd-density-estimation",
        full_name: "navidnawaj/hybrid-crowd-density-estimation",
        html_url: "https://github.com/navidnawaj",
        description: "Hybrid crowd counting pipeline combining LCDNet, MobileCount, and a lightweight router in PyTorch (B.Sc. Thesis).",
        stargazers_count: 0,
        forks_count: 0,
        language: "Python",
        updated_at: "2026-01-01T00:00:00Z",
        fork: false,
    },
    {
        id: 2,
        name: "full-stack-web-solutions",
        full_name: "navidnawaj/full-stack-web-solutions",
        html_url: "https://github.com/navidnawaj",
        description: "Production-ready web applications and business websites built with React, PHP, JavaScript, and REST APIs.",
        stargazers_count: 0,
        forks_count: 0,
        language: "JavaScript",
        updated_at: "2026-01-01T00:00:00Z",
        fork: false,
    },
];

export async function GET() {
    try {
        const githubSocial = SOCIALS.find((s) => s.name.toLowerCase() === "github");
        const username = githubSocial?.handle || "navidnawaj";

        const response = await fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
            {
                headers: {
                    Accept: "application/vnd.github.v3+json",
                    "User-Agent": "portfolio-app",
                },
                next: {
                    revalidate: 3600, // ISR cache for 1 hour
                },
            }
        );

        if (!response.ok) {
            console.warn(`GitHub API error: ${response.status}. Using fallback repos.`);
            return NextResponse.json(FALLBACK_REPOS);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            return NextResponse.json(FALLBACK_REPOS);
        }

        interface GitHubApiItem {
            id: number;
            name: string;
            full_name: string;
            html_url: string;
            description: string | null;
            stargazers_count?: number;
            forks_count?: number;
            language: string | null;
            updated_at: string;
            fork?: boolean;
        }

        const repos: GitHubRepo[] = data
            .filter(
                (item): item is GitHubApiItem =>
                    Boolean(item && typeof item === "object" && typeof item.id === "number" && typeof item.name === "string")
            )
            .map((item) => ({
                id: item.id,
                name: item.name,
                full_name: item.full_name || item.name,
                html_url: item.html_url || `https://github.com/${username}/${item.name}`,
                description: typeof item.description === "string" ? item.description : null,
                stargazers_count: typeof item.stargazers_count === "number" ? item.stargazers_count : 0,
                forks_count: typeof item.forks_count === "number" ? item.forks_count : 0,
                language: typeof item.language === "string" ? item.language : null,
                updated_at: typeof item.updated_at === "string" ? item.updated_at : new Date().toISOString(),
                fork: Boolean(item.fork),
            }));

        return NextResponse.json(repos);
    } catch (error) {
        console.error("Failed to fetch GitHub repos:", error);
        return NextResponse.json(FALLBACK_REPOS);
    }
}
