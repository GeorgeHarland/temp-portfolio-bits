async function getFirstReadmeImage(username: string, repoName: string): Promise<string | null> {
  try {
    // First try common screenshot paths
    const commonPaths = ['preview.png', 'screenshot.png', 'demo.png', 'preview.jpg', 'screenshot.jpg'];
    
    for (const path of commonPaths) {
      const response = await fetch(`https://raw.githubusercontent.com/${username}/${repoName}/main/${path}`, { method: 'HEAD' });
      if (response.ok) {
        return `https://raw.githubusercontent.com/${username}/${repoName}/main/${path}`;
      }
    }

    // If no common paths, try to get README and parse it
    const readmeResponse = await fetch(`https://api.github.com/repos/${username}/${repoName}/readme`);
    if (readmeResponse.ok) {
      const readme = await readmeResponse.json();
      const content = atob(readme.content);
      
      // Simple regex to find first image in markdown
      const imageMatch = content.match(/!\[.*?\]\((.*?)\)/);
      if (imageMatch && imageMatch[1]) {
        const imagePath = imageMatch[1];
        // Convert relative paths to absolute GitHub URLs
        if (imagePath.startsWith('./') || !imagePath.startsWith('http')) {
          return `https://raw.githubusercontent.com/${username}/${repoName}/main/${imagePath.replace('./', '')}`;
        }
        return imagePath;
      }
    }
    
    return null;
  } catch {
    return null;
  }
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  created_at: string;
  updated_at: string;
  topics: string[];
}

export async function getGitHubRepos(username: string): Promise<GitHubRepo[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=20`,
      {
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'Authorization': `Bearer ${process.env.GITHUB_TOKEN}`,
        },
        next: { revalidate: 3600 } // (1 hour cache)
      }
    );

    if (!response.ok) {
      console.error(`GitHub API error: ${response.status} ${response.statusText}`);
      return [];
    }

    const repos = await response.json();
    const filteredRepos = repos.filter((repo: GitHubRepo) => !repo.fork);
    
    const reposWithImages = await Promise.all(
      filteredRepos.slice(0, 10).map(async (repo: GitHubRepo) => ({
        ...repo,
        imageUrl: await getFirstReadmeImage(username, repo.name)
      }))
    );
    
    return reposWithImages;
  } catch (error) {
    console.error('Error fetching GitHub repos:', error);
    return [];
  }
}