import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  Search, 
  ChevronRight, 
  CheckCircle2, 
  Circle, 
  ExternalLink,
  BookOpen,
  PieChart,
  LayoutDashboard,
  Menu,
  X,
  Zap,
  Code2,
  Terminal,
  Layers
} from 'lucide-react';
import { DSA_TOPICS } from './data';

function App() {
  const [activeTopic, setActiveTopic] = useState('arrays');
  const [data, setData] = useState(DSA_TOPICS);
  const [searchTerm, setSearchTerm] = useState('');
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);

  const toggleSolved = (topicId, problemId) => {
    setData(prevData => prevData.map(topic => {
      if (topic.id === topicId) {
        return {
          ...topic,
          problems: topic.problems.map(prob => 
            prob.id === problemId ? { ...prob, solved: !prob.solved } : prob
          )
        };
      }
      return topic;
    }));
  };

  const calculateStats = () => {
    let total = 0;
    let solved = 0;
    data.forEach(topic => {
      topic.problems.forEach(prob => {
        total++;
        if (prob.solved) solved++;
      });
    });
    return { total, solved, percentage: Math.round((solved / total) * 100) };
  };

  const stats = calculateStats();
  const currentTopic = data.find(t => t.id === activeTopic);
  const filteredProblems = currentTopic.problems.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      {/* Sidebar - Desktop */}
      <aside className="sidebar desktop-only">
        <SidebarContent 
          data={data} 
          activeTopic={activeTopic} 
          setActiveTopic={setActiveTopic} 
          stats={stats}
        />
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <button 
              onClick={() => setShowMobileSidebar(true)}
              className="mobile-only menu-btn"
            >
              <Menu size={24} />
            </button>
            <div className="logo">
              <Zap className="logo-icon" size={24} />
              <h1 className="logo-text">DSA <span className="highlight">Sheet</span></h1>
            </div>
          </div>
          
          <div className="header-right">
            <div className="search-box">
              <Search className="search-icon" size={18} />
              <input 
                type="text" 
                placeholder="Search problems..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="user-avatar">AK</div>
          </div>
        </header>

        {/* Dashboard Area */}
        <div className="content-padding">
          {/* Progress Cards */}
          <div className="stats-grid">
            <div className="glass-card stat-card">
              <PieChart className="stat-icon text-indigo" />
              <div className="stat-info">
                <span className="stat-label">Total Progress</span>
                <span className="stat-value">{stats.solved}/{stats.total} Solved</span>
              </div>
              <div className="progress-mini">
                <div className="progress-fill" style={{ width: `${stats.percentage}%` }}></div>
              </div>
            </div>
            <div className="glass-card stat-card">
              <Trophy className="stat-icon text-amber" />
              <div className="stat-info">
                <span className="stat-label">Current Streak</span>
                <span className="stat-value">5 Days</span>
              </div>
            </div>
            <div className="glass-card stat-card">
              <Code2 className="stat-icon text-emerald" />
              <div className="stat-info">
                <span className="stat-label">Practice Rank</span>
                <span className="stat-value">Expert</span>
              </div>
            </div>
          </div>

          <div className="topic-header">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={currentTopic.id}
            >
               <h2 className="topic-title">{currentTopic.title}</h2>
               <p className="topic-desc">{currentTopic.description}</p>
            </motion.div>
          </div>

          {/* Problem List */}
          <div className="problem-list">
            <AnimatePresence mode="popLayout">
              {filteredProblems.map((prob, idx) => (
                <motion.div
                  layout
                  key={prob.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`problem-card glass-card ${prob.solved ? 'solved' : ''}`}
                  onClick={() => toggleSolved(activeTopic, prob.id)}
                >
                  <div className="problem-main">
                    <div className="solve-status">
                      {prob.solved ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                    </div>
                    <div className="problem-info">
                      <h3 className="problem-name">{prob.title}</h3>
                      <div className="problem-meta">
                        <span className={`difficulty ${prob.difficulty.toLowerCase()}`}>
                          {prob.difficulty}
                        </span>
                        <span className="platform-tag">{prob.platform}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="problem-actions">
                    <a 
                      href={prob.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="action-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {filteredProblems.length === 0 && (
              <div className="empty-state">
                <Search size={48} className="empty-icon" />
                <p>No problems found matching "{searchTerm}"</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {showMobileSidebar && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileSidebar(false)}
              className="modal-backdrop" 
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="mobile-sidebar"
            >
              <div className="mobile-sidebar-header">
                 <h2 className="logo-text">Menu</h2>
                 <button className="close-btn" onClick={() => setShowMobileSidebar(false)}><X size={24} /></button>
              </div>
              <SidebarContent 
                data={data} 
                activeTopic={activeTopic} 
                setActiveTopic={setActiveTopic} 
                stats={stats}
                onItemClick={() => setShowMobileSidebar(false)}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style jsx="true">{`
        .app-container {
          display: flex;
          height: 100vh;
          width: 100vw;
          background: #0b0f1a;
          color: #e2e8f0;
          overflow: hidden;
        }

        .sidebar {
          width: 280px;
          border-right: 1px solid rgba(255,255,255,0.05);
          background: #0f172a;
          display: flex;
          flex-direction: column;
        }

        .desktop-only { display: flex; }
        .mobile-only { display: none; }

        @media (max-width: 1024px) {
          .desktop-only { display: none; }
          .mobile-only { display: block; }
        }

        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          background: radial-gradient(circle at 50% 0%, #1e293b 0%, #0b0f1a 100%);
        }

        .header {
          height: 70px;
          padding: 0 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(10px);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-left { display: flex; align-items: center; gap: 16px; }
        .logo { display: flex; align-items: center; gap: 12px; }
        .logo-icon { color: #6366f1; }
        .logo-text { font-size: 1.25rem; font-weight: 800; letter-spacing: -0.5px; }
        .highlight { color: #6366f1; }

        .header-right { display: flex; align-items: center; gap: 20px; }
        .search-box {
          position: relative;
          display: flex;
          align-items: center;
        }
        .search-icon { position: absolute; left: 12px; color: #64748b; }
        .search-box input {
          background: #1e293b;
          border: 1px solid #334155;
          border-radius: 12px;
          padding: 10px 12px 10px 40px;
          color: white;
          width: 260px;
          font-size: 0.9rem;
          outline: none;
          transition: all 0.3s;
        }
        .search-box input:focus { border-color: #6366f1; box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1); }

        .user-avatar {
          width: 38px;
          height: 38px;
          background: linear-gradient(135deg, #6366f1, #a855f7);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 0.8rem;
        }

        .content-padding { padding: 32px; max-width: 1200px; margin: 0 auto; width: 100%; }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
        }

        .stat-card {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          position: relative;
          overflow: hidden;
        }
        .stat-icon { width: 42px; height: 42px; opacity: 0.8; }
        .text-indigo { color: #818cf8; }
        .text-amber { color: #fbbf24; }
        .text-emerald { color: #34d399; }
        .stat-info { display: flex; flex-direction: column; }
        .stat-label { font-size: 0.8rem; color: #94a3b8; font-weight: 500; }
        .stat-value { font-size: 1.25rem; font-weight: 700; color: white; }
        .progress-mini {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: rgba(255,255,255,0.05);
        }
        .progress-fill { height: 100%; background: #6366f1; transition: width 1s ease-out; }

        .topic-header { margin-bottom: 24px; }
        .topic-title { font-size: 2rem; font-weight: 800; margin-bottom: 8px; }
        .topic-desc { color: #94a3b8; font-size: 1rem; }

        .problem-list { display: flex; flex-direction: column; gap: 12px; }
        .problem-card {
          padding: 16px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: all 0.2s;
          border-left: 4px solid transparent;
        }
        .problem-card:hover { transform: translateX(4px); background: rgba(255,255,255,0.03); }
        .problem-card.solved { border-left-color: #6366f1; background: rgba(99, 102, 241, 0.03); }
        .problem-card.solved .problem-name { color: #94a3b8; text-decoration: line-through; }
        .problem-card.solved .solve-status { color: #6366f1; }

        .problem-main { display: flex; align-items: center; gap: 20px; }
        .solve-status { color: #334155; }
        .problem-name { font-size: 1.05rem; font-weight: 600; }
        .problem-meta { display: flex; align-items: center; gap: 12px; margin-top: 4px; }
        
        .difficulty { font-size: 0.7rem; font-weight: 800; text-transform: uppercase; padding: 2px 8px; border-radius: 6px; }
        .difficulty.easy { color: #10b981; background: rgba(16, 185, 129, 0.1); }
        .difficulty.medium { color: #f59e0b; background: rgba(245, 158, 11, 0.1); }
        .difficulty.hard { color: #ef4444; background: rgba(239, 68, 68, 0.1); }
        .platform-tag { font-size: 0.75rem; color: #64748b; }

        .action-btn { 
          padding: 8px; 
          border-radius: 8px; 
          color: #64748b; 
          transition: all 0.2s; 
        }
        .action-btn:hover { color: #6366f1; background: rgba(99, 102, 241, 0.1); }

        .glass-card {
          background: rgba(30, 41, 59, 0.4);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 16px;
        }

        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(4px);
          z-index: 1000;
        }
        .mobile-sidebar {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 300px;
          background: #0f172a;
          z-index: 1001;
          display: flex;
          flex-direction: column;
        }
        .mobile-sidebar-header {
          padding: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .empty-state {
          padding: 80px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          color: #475569;
        }
        .empty-icon { margin-bottom: 16px; opacity: 0.2; }

        @media (max-width: 640px) {
          .content-padding { padding: 20px; }
          .stats-grid { grid-template-columns: 1fr; }
          .header { padding: 0 16px; }
          .search-box input { width: 140px; }
        }
      `}</style>
    </div>
  );
}

function SidebarContent({ data, activeTopic, setActiveTopic, stats, onItemClick }) {
  return (
    <div className="sidebar-inner">
      <div className="sidebar-header desktop-only">
        <div className="profile-compact">
           <Trophy className="profile-icon" size={20} />
           <span>Expert Prep</span>
        </div>
      </div>

      <div className="sidebar-nav">
        <span className="nav-label">Curriculum</span>
        {data.map(topic => {
          const solvedCount = topic.problems.filter(p => p.solved).length;
          const isActive = activeTopic === topic.id;
          return (
            <button
              key={topic.id}
              onClick={() => {
                setActiveTopic(topic.id);
                if (onItemClick) onItemClick();
              }}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <div className="nav-item-left">
                <Layers size={18} className="nav-icon" />
                <span className="nav-text">{topic.title}</span>
              </div>
              <span className="nav-count">{solvedCount}/{topic.problems.length}</span>
            </button>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <div className="footer-progress">
          <div className="footer-header">
            <span className="footer-label">Overall Mastery</span>
            <span className="footer-val">{stats.percentage}%</span>
          </div>
          <div className="footer-bar">
            <motion.div 
              className="footer-fill"
              initial={{ width: 0 }}
              animate={{ width: `${stats.percentage}%` }}
            />
          </div>
        </div>
      </div>

      <style jsx="true">{`
        .sidebar-inner { display: flex; flex-direction: column; height: 100%; }
        .sidebar-header { padding: 32px 24px 20px; }
        .profile-compact {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.03);
          padding: 8px 16px;
          border-radius: 12px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #94a3b8;
        }
        .profile-icon { color: #fbbf24; }

        .sidebar-nav { flex: 1; padding: 20px 16px; }
        .nav-label {
          display: block;
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #475569;
          font-weight: 800;
          margin-bottom: 12px;
          padding-left: 12px;
        }

        .nav-item {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 14px;
          background: transparent;
          border: none;
          border-radius: 12px;
          color: #94a3b8;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 4px;
        }

        .nav-item:hover { background: rgba(255,255,255,0.03); color: white; }
        .nav-item.active { background: rgba(99, 102, 241, 0.1); color: #818cf8; }

        .nav-item-left { display: flex; align-items: center; gap: 12px; }
        .nav-icon { opacity: 0.7; }
        .nav-text { font-size: 0.95rem; font-weight: 600; }
        .nav-count { font-size: 0.7rem; font-weight: 700; background: rgba(0,0,0,0.2); padding: 2px 8px; border-radius: 6px; }

        .sidebar-footer { padding: 24px; border-top: 1px solid rgba(255,255,255,0.05); }
        .footer-progress { display: flex; flex-direction: column; gap: 10px; }
        .footer-header { display: flex; justify-content: space-between; align-items: center; }
        .footer-label { font-size: 0.75rem; color: #64748b; font-weight: 600; }
        .footer-val { font-size: 0.85rem; color: #818cf8; font-weight: 700; }
        .footer-bar { height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; overflow: hidden; }
        .footer-fill { height: 100%; background: linear-gradient(90deg, #6366f1, #a855f7); }
      `}</style>
    </div>
  );
}

export default App;
