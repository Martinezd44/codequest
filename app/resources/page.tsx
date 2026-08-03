import { resourceCategories } from '@/lib/data/resources';

const typeBadge: Record<string, string> = {
  Article: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Video: 'bg-red-500/10 text-red-400 border-red-500/20',
  Course: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  Tool: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  Book: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Practice: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
};

export default function ResourcesPage() {
  return (
    <div className="p-4 sm:p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Resources</h1>
        <p className="text-zinc-400">
          Curated, high-quality learning resources for every topic. All free options marked.
        </p>
      </div>

      <div className="space-y-10">
        {resourceCategories.map(cat => (
          <section key={cat.topic}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">{cat.icon}</span>
              <h2 className={`text-lg font-bold ${cat.color}`}>{cat.topic}</h2>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {cat.resources.map(r => (
                <a
                  key={r.url}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-zinc-600 transition-colors group"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-white font-medium group-hover:text-cyan-300 transition-colors">
                        {r.title}
                      </span>
                      {r.free && (
                        <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                          Free
                        </span>
                      )}
                    </div>
                    <p className="text-zinc-400 text-sm">{r.description}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`text-xs px-2 py-0.5 rounded border font-medium ${typeBadge[r.type] ?? ''}`}>
                      {r.type}
                    </span>
                    <span className="text-zinc-600 group-hover:text-zinc-400 transition-colors">→</span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
