'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getProjectById, getProjectsByTopic } from '@/lib/data/projects';
import { topics } from '@/lib/data/topics';
import { getProgress, markProjectComplete } from '@/lib/progress';

const difficultyStyle = {
  Easy: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Hard: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const project = getProjectById(id);
  const [completed, setCompleted] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);

  useEffect(() => {
    const p = getProgress();
    setCompleted((p.completedProjects ?? []).includes(id));
  }, [id]);

  if (!project) {
    return (
      <div className="p-8">
        <p className="text-zinc-400">Project not found.</p>
        <Link href="/projects" className="text-cyan-400 hover:underline text-sm mt-2 inline-block">
          Back to Projects
        </Link>
      </div>
    );
  }

  const topic = topics.find(t => t.id === project.topicId);
  const siblingProjects = getProjectsByTopic(project.topicId).filter(p => p.id !== id);

  function handleMarkComplete() {
    markProjectComplete(id);
    setCompleted(true);
    setShowConfirm(false);
    setJustCompleted(true);
  }

  return (
    <div className="p-8 max-w-4xl">
      {/* Back link */}
      <Link href="/projects" className="text-zinc-500 hover:text-zinc-300 text-sm flex items-center gap-1 mb-6 transition-colors">
        ← Back to Projects
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          {topic && (
            <span className="text-sm text-zinc-400 flex items-center gap-1">
              <span>{topic.icon}</span> {topic.title}
            </span>
          )}
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${difficultyStyle[project.difficulty]}`}>
            {project.difficulty}
          </span>
          <span className="text-xs text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded">{project.estimatedTime}</span>
          {completed && (
            <span className="text-emerald-400 text-xs font-semibold flex items-center gap-1">
              <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">✓</span>
              Completed +150 XP
            </span>
          )}
        </div>
        <h1 className="text-3xl font-bold text-white mb-3">{project.title}</h1>
        <p className="text-zinc-400 text-lg">{project.description}</p>
      </div>

      {/* Just-completed banner */}
      {justCompleted && (
        <div className="mb-6 bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 flex items-center gap-3">
          <span className="text-2xl">🎉</span>
          <div>
            <div className="text-emerald-400 font-semibold">Project completed! +150 XP earned.</div>
            <div className="text-zinc-400 text-sm">Great work — keep building!</div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-8">

          {/* About */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">About This Project</h2>
            <p className="text-zinc-300 leading-relaxed">{project.about}</p>
          </section>

          {/* Requirements */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">Requirements</h2>
            <ul className="space-y-2">
              {project.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-3 text-zinc-300 text-sm">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 flex items-center justify-center text-xs flex-shrink-0">
                    {i + 1}
                  </span>
                  {req}
                </li>
              ))}
            </ul>
          </section>

          {/* Steps */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">How to Build It</h2>
            <div className="space-y-4">
              {project.steps.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {i + 1}
                    </div>
                    {i < project.steps.length - 1 && (
                      <div className="w-px flex-1 bg-zinc-800 mt-2" />
                    )}
                  </div>
                  <div className="pb-4 flex-1">
                    <div className="text-white font-semibold mb-1">{step.title}</div>
                    <div className="text-zinc-400 text-sm leading-relaxed">{step.details}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Stretch goals */}
          {project.stretch && project.stretch.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-white mb-3">Stretch Goals</h2>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-2">
                {project.stretch.map((goal, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-zinc-400">
                    <span className="text-purple-400 mt-0.5">★</span>
                    {goal}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-5">

          {/* Skills */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Skills You'll Practice</h3>
            <div className="flex flex-wrap gap-2">
              {project.skills.map(skill => (
                <span key={skill} className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded border border-zinc-700">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Hints */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Hints</h3>
            <div className="space-y-2">
              {project.hints.map((hint, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-zinc-400">
                  <span className="text-yellow-400 mt-0.5 flex-shrink-0">💡</span>
                  {hint}
                </div>
              ))}
            </div>
          </div>

          {/* Mark complete */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-2">Progress</h3>
            {completed ? (
              <div className="text-emerald-400 text-sm font-medium flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs">✓</span>
                Completed — +150 XP earned
              </div>
            ) : (
              <>
                <p className="text-xs text-zinc-500 mb-3">Built it? Mark it complete to earn 150 XP.</p>
                {!showConfirm ? (
                  <button
                    onClick={() => setShowConfirm(true)}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold py-2 rounded-lg transition-colors"
                  >
                    Mark as Complete
                  </button>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs text-zinc-300">Did you actually complete this project?</p>
                    <div className="flex gap-2">
                      <button
                        onClick={handleMarkComplete}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2 rounded-lg transition-colors"
                      >
                        Yes, I built it!
                      </button>
                      <button
                        onClick={() => setShowConfirm(false)}
                        className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-xs font-semibold py-2 rounded-lg transition-colors"
                      >
                        Not yet
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Other projects in this topic */}
          {siblingProjects.length > 0 && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-white mb-3">More in {topic?.title}</h3>
              <div className="space-y-2">
                {siblingProjects.map(p => (
                  <Link
                    key={p.id}
                    href={`/projects/${p.id}`}
                    className="flex items-center justify-between text-sm text-zinc-400 hover:text-zinc-200 transition-colors group"
                  >
                    <span className="truncate">{p.title}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded border flex-shrink-0 ml-2 ${difficultyStyle[p.difficulty]}`}>
                      {p.difficulty}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
