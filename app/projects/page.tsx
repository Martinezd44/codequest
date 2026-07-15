'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { topics } from '@/lib/data/topics';
import { projects, getProjectsByTopic } from '@/lib/data/projects';
import { getProgress } from '@/lib/progress';

const difficultyStyle = {
  Easy: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Hard: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export default function ProjectsPage() {
  const [completedProjects, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    setCompleted(getProgress().completedProjects ?? []);
  }, []);

  const topicsWithProjects = topics.filter(t => getProjectsByTopic(t.id).length > 0);
  const totalProjects = projects.length;
  const doneCount = completedProjects.length;

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
        <p className="text-zinc-400 mb-4">
          Apply what you've learned by building real projects. Each topic has Easy, Medium, and Hard projects.
        </p>
        <div className="flex items-center gap-6 text-sm">
          <span className="text-zinc-400">
            <span className="text-white font-semibold">{doneCount}</span> / {totalProjects} completed
          </span>
          <span className="text-zinc-400">
            <span className="text-emerald-400 font-semibold">+150 XP</span> per project
          </span>
        </div>
      </div>

      <div className="space-y-10">
        {topicsWithProjects.map(topic => {
          const topicProjects = getProjectsByTopic(topic.id);
          const doneTopic = topicProjects.filter(p => completedProjects.includes(p.id)).length;

          return (
            <div key={topic.id}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{topic.icon}</span>
                <div>
                  <h2 className="text-lg font-bold text-white">{topic.title}</h2>
                  <span className="text-xs text-zinc-500">{doneTopic}/{topicProjects.length} completed</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {topicProjects.map(project => {
                  const done = completedProjects.includes(project.id);
                  return (
                    <Link
                      key={project.id}
                      href={`/projects/${project.id}`}
                      className={`block rounded-xl border p-5 transition-all hover:scale-[1.01] ${
                        done
                          ? 'bg-emerald-500/5 border-emerald-500/30'
                          : `${topic.color} ${topic.borderColor}`
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${difficultyStyle[project.difficulty]}`}>
                          {project.difficulty}
                        </span>
                        {done && (
                          <span className="text-emerald-400 text-xs font-medium flex items-center gap-1">
                            <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">✓</span>
                            Done
                          </span>
                        )}
                      </div>

                      <h3 className="text-white font-semibold mb-1">{project.title}</h3>
                      <p className="text-zinc-400 text-sm mb-3 line-clamp-2">{project.description}</p>

                      <div className="flex items-center justify-between text-xs text-zinc-500">
                        <span>{project.estimatedTime}</span>
                        <span className={`font-medium ${topic.textColor}`}>{project.skills.length} skills</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
