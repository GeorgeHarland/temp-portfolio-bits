import Image from "next/image";

interface Repo {
  id: string;
  name: string;
  description: string;
  url: string;
  language?: string;
  stars?: number;
  imageUrl?: string;
}

interface RepoListProps {
  repos: Repo[];
  title?: string;
}

export default function RepoList({ repos, title = "Projects" }: RepoListProps) {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h2 className="text-2xl font-bold mb-6">{title}</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {repos.map((repo) => (
          <div key={repo.id} className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
            {repo.imageUrl && (
              <div className="relative h-48 w-full">
                <Image
                  src={repo.imageUrl}
                  alt={`${repo.name} preview`}
                  fill
                  className="object-cover"
                  onError={(e) => {
                    const parent = (e.target as HTMLElement).closest('.relative');
                    if (parent) parent.style.display = 'none';
                  }}
                />
              </div>
            )}
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold">
                  <a 
                    href={repo.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-blue-600 transition-colors"
                  >
                    {repo.name}
                  </a>
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  {repo.language && (
                    <span className="px-2 py-1 bg-gray-100 rounded">
                      {repo.language}
                    </span>
                  )}
                  {repo.stars !== undefined && repo.stars > 0 && (
                    <span>⭐ {repo.stars}</span>
                  )}
                </div>
              </div>
              <p className="text-gray-600">{repo.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}