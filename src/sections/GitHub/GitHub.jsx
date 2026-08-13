import { PERSONAL_INFO } from '../../data/personalInfo.js';
import FadeUp from '../../components/FadeUp/FadeUp.jsx';
import './GitHub.css';

const PINNED_LIVE_REPOS = [
  {
    name: 'CodeInsight-Engine',
    full_name: 'thunderrbox/CodeInsight-Engine',
    description: 'Docker-sandboxed online judge executing untrusted code in network-isolated containers. Uses BullMQ and Redis for queue management, and parses AST metrics for code quality scoring.',
    language: 'TypeScript',
    html_url: 'https://github.com/thunderrbox/CodeInsight-Engine',
    homepage: null,
    status: 'Ongoing Project',
    topics: ['docker', 'redis', 'bullmq', 'ast-parser', 'online-judge'],
  },
  {
    name: 'Dispatchly',
    full_name: 'thunderrbox/Dispatchly',
    description: 'Full-stack last-mile delivery management platform. Auto-detects zones, computes volumetric rates, and assigns nearest agent via Haversine distance. Built with Next.js, Prisma & PostgreSQL.',
    language: 'TypeScript',
    html_url: 'https://github.com/thunderrbox/Dispatchly',
    homepage: 'https://dispatchlyhey.vercel.app',
    status: 'Live & Active',
    topics: ['nextjs', 'prisma', 'postgresql', 'typescript', 'tailwinds'],
  },
  {
    name: 'AeroPulse',
    full_name: 'thunderrbox/AeroPulse',
    description: 'Live flight telemetry and aircraft metrics dashboard. Real-time visual tracking, responsive flight stats monitoring, and REST API integration.',
    language: 'JavaScript',
    html_url: 'https://github.com/thunderrbox/AeroPulse',
    homepage: 'https://aero-pulse-nine.vercel.app',
    status: 'Live & Active',
    topics: ['react', 'javascript', 'telemetry', 'vercel'],
  },
  {
    name: 'forge-kanban',
    full_name: 'thunderrbox/forge-kanban',
    description: 'Full-stack Kanban workflow engine featuring drag-and-drop task management, column state transitions, and Laravel MVC architecture.',
    language: 'PHP',
    html_url: 'https://github.com/thunderrbox/forge-kanban',
    homepage: 'https://kanban-eight-opal.vercel.app',
    status: 'Live & Active',
    topics: ['laravel', 'php', 'blade', 'kanban'],
  },
  {
    name: 'AlgoScheduler',
    full_name: 'thunderrbox/AlgoScheduler',
    description: 'Interactive CPU scheduling simulator implementing 6 scheduling algorithms (FCFS, SJF, Round Robin, Priority, SRTF, MLFQ) with dynamic Gantt charts.',
    language: 'JavaScript',
    html_url: 'https://github.com/thunderrbox/AlgoScheduler',
    homepage: null,
    status: 'Live Simulator',
    topics: ['react', 'dsa', 'operating-systems', 'gantt-chart'],
  },
  {
    name: 'MediGuide',
    full_name: 'thunderrbox/MediGuide',
    description: 'Medicine delivery and appointment booking system integrating doctor consultation workflows and AI assistant features.',
    language: 'JavaScript',
    html_url: 'https://github.com/thunderrbox/MediGuide',
    homepage: null,
    status: 'Ongoing Project',
    topics: ['nodejs', 'express', 'mongodb', 'gpt-api'],
  },
  {
    name: 'LeetCode-',
    full_name: 'thunderrbox/LeetCode-',
    description: 'Curated repository of 500+ algorithmic solutions in C++ covering DP, Graph Theory, Trees, and Sliding Window. Peak rating: 1590.',
    language: 'C++',
    html_url: 'https://github.com/thunderrbox/LeetCode-',
    homepage: null,
    status: 'Ongoing DSA Archive',
    topics: ['cpp', 'dsa', 'leetcode', 'algorithms'],
  },
];

const LANG_COLORS = {
  'TypeScript': '#3178c6',
  'JavaScript': '#f1e05a',
  'C++': '#f34b7d',
  'PHP': '#4F5D95',
};

function RepoCard({ repo, index }) {
  const langColor = LANG_COLORS[repo.language] || '#888';

  return (
    <FadeUp delay={0.1 + index * 0.08}>
      <div className="gh-repo-card">
        <div className="gh-repo-header">
          <div className="gh-repo-name-wrap">
            <svg className="gh-repo-icon" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
              <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 010-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"/>
            </svg>
            <span className="gh-repo-name">{repo.name}</span>
          </div>
          <span className={`gh-repo-status ${repo.homepage ? 'live' : 'ongoing'}`}>
            {repo.homepage ? '● Live App' : '⚡ Ongoing'}
          </span>
        </div>

        <p className="gh-repo-desc">{repo.description}</p>

        {repo.topics && repo.topics.length > 0 && (
          <div className="gh-repo-topics">
            {repo.topics.map(t => (
              <span key={t} className="gh-topic-badge">#{t}</span>
            ))}
          </div>
        )}

        <div className="gh-repo-footer">
          <div className="gh-repo-meta">
            {repo.language && (
              <span className="gh-lang">
                <span className="gh-lang-dot" style={{ background: langColor }} />
                {repo.language}
              </span>
            )}
          </div>
          <div className="gh-repo-actions">
            {repo.homepage && (
              <a href={repo.homepage} className="gh-link-btn gh-link-demo" target="_blank" rel="noopener noreferrer">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                Live Demo
              </a>
            )}
            <a href={repo.html_url} className="gh-link-btn" target="_blank" rel="noopener noreferrer">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              Repository
            </a>
          </div>
        </div>
      </div>
    </FadeUp>
  );
}

export default function GitHub() {
  return (
    <section className="github-section" id="github">
      <FadeUp>
        <span className="section-eyebrow">GitHub Spotlight</span>
        <h2 className="section-title">Live & Pinned Projects</h2>
        <p className="section-subtitle">
          Directly from my GitHub profile — featuring live deployed platforms and active engineering repositories.
        </p>
      </FadeUp>

      <div className="gh-repos-grid">
        {PINNED_LIVE_REPOS.map((repo, i) => (
          <RepoCard key={repo.name} repo={repo} index={i} />
        ))}
      </div>

      <FadeUp delay={0.4}>
        <div className="gh-profile-cta">
          <div className="gh-cta-text">
            <span className="gh-cta-label">GitHub Profile</span>
            <p>Explore all repositories, activity graph, and code contributions.</p>
          </div>
          <a
            href={PERSONAL_INFO.github}
            className="btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
            Visit @thunderrbox on GitHub
          </a>
        </div>
      </FadeUp>
    </section>
  );
}
