import { useState, useEffect, useRef } from 'react';
import { PERSONAL_INFO } from '../../data/personalInfo.js';
import FadeUp from '../../components/FadeUp/FadeUp.jsx';
import './GitHub.css';

const FEATURED_REPOS = [
  {
    name: 'Dispatchly',
    full_name: 'thunderrbox/Dispatchly',
    description: 'Full-stack last-mile delivery platform. Auto-detects zones, computes volumetric rates, assigns nearest agent via Haversine distance. Role-based access for Customers, Agents & Admins.',
    language: 'TypeScript',
    html_url: 'https://github.com/thunderrbox/Dispatchly',
    homepage: 'https://dispatchlyhey.vercel.app',
    stargazers_count: 0,
    topics: ['nextjs', 'prisma', 'postgresql', 'typescript'],
  },
  {
    name: 'forge-kanban',
    full_name: 'thunderrbox/forge-kanban',
    description: 'Full-stack Kanban board with drag-and-drop task management, column-based workflows, and Laravel MVC architecture.',
    language: 'PHP',
    html_url: 'https://github.com/thunderrbox/forge-kanban',
    homepage: 'https://kanban-eight-opal.vercel.app',
    stargazers_count: 0,
    topics: ['laravel', 'php', 'kanban'],
  },
  {
    name: 'LeetCode-',
    full_name: 'thunderrbox/LeetCode-',
    description: 'Curated 500+ algorithmic solutions in C++, organized by pattern — DP, Graphs, Trees, Sliding Window, and more. LeetCode peak rating: 1590.',
    language: 'C++',
    html_url: 'https://github.com/thunderrbox/LeetCode-',
    homepage: null,
    stargazers_count: 0,
    topics: ['dsa', 'leetcode', 'algorithms', 'cpp'],
  },
  {
    name: 'abhirana.me',
    full_name: 'thunderrbox/abhirana.me',
    description: 'This portfolio — built with React, Vite, Framer Motion, and vanilla CSS. Deployed via GitHub Pages.',
    language: 'JavaScript',
    html_url: 'https://github.com/thunderrbox/abhirana.me',
    homepage: 'https://abhirana.me',
    stargazers_count: 0,
    topics: ['react', 'vite', 'portfolio'],
  },
];

const LANG_COLORS = {
  'TypeScript': '#3178c6',
  'JavaScript': '#f1e05a',
  'C++': '#f34b7d',
  'PHP': '#4F5D95',
  'Python': '#3572A5',
  'Java': '#b07219',
  'Go': '#00ADD8',
  'Rust': '#dea584',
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
          <span className="gh-repo-visibility">Public</span>
        </div>

        <p className="gh-repo-desc">{repo.description}</p>

        {repo.topics && repo.topics.length > 0 && (
          <div className="gh-repo-topics">
            {repo.topics.slice(0, 4).map(t => (
              <span key={t} className="gh-topic-badge">{t}</span>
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
                Live
              </a>
            )}
            <a href={repo.html_url} className="gh-link-btn" target="_blank" rel="noopener noreferrer">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              Code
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
        <span className="section-eyebrow">Open Source</span>
        <h2 className="section-title">GitHub Projects</h2>
        <p className="section-subtitle">
          Real repositories, real code. Every project solves a concrete problem with deliberate technology choices.
        </p>
      </FadeUp>

      <div className="gh-repos-grid">
        {FEATURED_REPOS.map((repo, i) => (
          <RepoCard key={repo.name} repo={repo} index={i} />
        ))}
      </div>

      <FadeUp delay={0.4}>
        <div className="gh-profile-cta">
          <div className="gh-cta-text">
            <span className="gh-cta-label">Want to see more?</span>
            <p>Check out all my projects, contributions, and activity on GitHub.</p>
          </div>
          <a
            href={PERSONAL_INFO.github}
            className="btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
            View GitHub Profile
          </a>
        </div>
      </FadeUp>
    </section>
  );
}
