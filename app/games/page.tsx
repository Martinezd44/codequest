import Link from 'next/link';

const games = [
  {
    href: '/games/test',
    icon: '📋',
    title: 'Comprehensive Test',
    description: 'A full exam across all topics with every question type — multiple choice, fill-in-the-blank, predict the output, and debug. No timer. Get a detailed score breakdown.',
    color: 'bg-cyan-500/10 border-cyan-500/20 hover:bg-cyan-500/15',
    label: 'Take Exam',
  },
  {
    href: '/games/quiz',
    icon: '🎯',
    title: 'Quiz Mode',
    description: 'Answer timed multiple-choice questions across all topics. Race the clock and build your knowledge.',
    color: 'bg-pink-500/10 border-pink-500/20 hover:bg-pink-500/15',
    label: 'Play Quiz',
  },
  {
    href: '/games/flashcards',
    icon: '🃏',
    title: 'Flashcards',
    description: 'Flip through cards with terms, concepts, and commands. Great for memorizing key material.',
    color: 'bg-teal-500/10 border-teal-500/20 hover:bg-teal-500/15',
    label: 'Study Cards',
  },
];

export default function GamesPage() {
  return (
    <div className="p-4 sm:p-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Games</h1>
        <p className="text-zinc-400">Make learning stick with interactive games and challenges.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {games.map(g => (
          <div key={g.href} className={`border rounded-xl p-7 transition-colors ${g.color}`}>
            <div className="text-4xl mb-4">{g.icon}</div>
            <h2 className="text-xl font-bold text-white mb-2">{g.title}</h2>
            <p className="text-zinc-400 text-sm mb-6 leading-relaxed">{g.description}</p>
            <Link
              href={g.href}
              className="inline-block bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
            >
              {g.label} →
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center">
        <div className="text-3xl mb-2">🏗️</div>
        <h3 className="text-white font-semibold mb-1">More Games Coming Soon</h3>
        <p className="text-zinc-400 text-sm">Terminal Trainer, Code Puzzle, and Bug Hunt are in development.</p>
      </div>
    </div>
  );
}
