import Navbar from "@/components/navbar";
import Profile from "@/components/profile";
import RepoList from "@/components/repo-list";
import { getGitHubRepos } from "@/services/github";

const fallbackRepos = [
  {
    id: "1",
    name: "Check GitHub",
    description: "You'll see this if GitHub has rate limited me. Visit github.com/georgeharland to see my projects",
    url: "https://github.com/georgeharland",
    language: "Various",
    stars: 0,
  },
];

export default async function Home() {
  let githubRepos = await getGitHubRepos("georgeharland");
  
  if (githubRepos.length === 0) {
    githubRepos = fallbackRepos as any;
  }
  
  const repos = githubRepos.map(repo => ({
    id: repo.id.toString(),
    name: repo.name,
    description: repo.description || "No description available",
    url: repo.html_url,
    language: repo.language,
    stars: repo.stargazers_count,
    imageUrl: repo.imageUrl,
  }));

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <section id="about">
          <Profile
            name="George Harland"
            title="Full-Stack Software Engineer"
            imageUrl="/profile.png"
          />
        </section>
        <section id="projects" className="bg-gray-50">
          <RepoList repos={repos} />
        </section>
      </main>
    </div>
  );
}
