import React, { useState, useEffect } from 'react';
import { Vote, BarChart3, Settings, Plus, Trash2, CheckCircle2 } from 'lucide-react';

function App() {
  const [view, setView] = useState('vote');
  const [candidates, setCandidates] = useState([]);
  const [hasVoted, setHasVoted] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedCandidates = localStorage.getItem('evoting_candidates');
    const savedVoteStatus = localStorage.getItem('evoting_hasVoted');
    
    if (savedCandidates) {
      setCandidates(JSON.parse(savedCandidates));
    } else {
      // Default candidates for demo
      const defaults = [
        { id: 1, name: 'Calon Ketua 1', description: 'Visi: Memajukan organisasi', votes: 0, color: '#4f46e5' },
        { id: 2, name: 'Calon Ketua 2', description: 'Visi: Transparansi dan Akuntabilitas', votes: 0, color: '#10b981' },
        { id: 3, name: 'Calon Ketua 3', description: 'Visi: Inovasi Digital', votes: 0, color: '#f59e0b' }
      ];
      setCandidates(defaults);
      localStorage.setItem('evoting_candidates', JSON.stringify(defaults));
    }

    if (savedVoteStatus === 'true') {
      setHasVoted(true);
    }
  }, []);

  const handleVote = (id) => {
    if (hasVoted) return;

    const newCandidates = candidates.map(c => 
      c.id === id ? { ...c, votes: c.votes + 1 } : c
    );
    
    setCandidates(newCandidates);
    setHasVoted(true);
    
    localStorage.setItem('evoting_candidates', JSON.stringify(newCandidates));
    localStorage.setItem('evoting_hasVoted', 'true');
    alert('Terima kasih sudah memilih!');
  };

  const resetSystem = () => {
    if (confirm('Apakah Anda yakin ingin mereset semua data?')) {
      const defaults = [
        { id: 1, name: 'Calon Ketua 1', description: 'Visi: Memajukan organisasi', votes: 0, color: '#4f46e5' },
        { id: 2, name: 'Calon Ketua 2', description: 'Visi: Transparansi dan Akuntabilitas', votes: 0, color: '#10b981' },
        { id: 3, name: 'Calon Ketua 3', description: 'Visi: Inovasi Digital', votes: 0, color: '#f59e0b' }
      ];
      setCandidates(defaults);
      setHasVoted(false);
      localStorage.setItem('evoting_candidates', JSON.stringify(defaults));
      localStorage.removeItem('evoting_hasVoted');
    }
  };

  const addCandidate = (name, description) => {
    const newCandidate = {
      id: Date.now(),
      name,
      description,
      votes: 0,
      color: '#' + Math.floor(Math.random()*16777215).toString(16)
    };
    const newCandidates = [...candidates, newCandidate];
    setCandidates(newCandidates);
    localStorage.setItem('evoting_candidates', JSON.stringify(newCandidates));
  };

  const deleteCandidate = (id) => {
    if (confirm('Hapus kandidat ini?')) {
      const newCandidates = candidates.filter(c => c.id !== id);
      setCandidates(newCandidates);
      localStorage.setItem('evoting_candidates', JSON.stringify(newCandidates));
    }
  };

  return (
    <div>
      {/* Header */}
      <header className="header">
        <div className="container header-content">
          <div className="brand">
            <Vote size={32} color="var(--primary)" />
            <span>E-Voting Simpel</span>
          </div>
          <nav className="nav">
            <button 
              onClick={() => setView('vote')}
              className={`nav-btn ${view === 'vote' ? 'active' : ''}`}
            >
              <Vote size={20} />
              <span style={{ display: 'none' }} className="sm-inline">Voting</span>
            </button>
            <button 
              onClick={() => setView('results')}
              className={`nav-btn ${view === 'results' ? 'active' : ''}`}
            >
              <BarChart3 size={20} />
              <span style={{ display: 'none' }} className="sm-inline">Hasil</span>
            </button>
            <button 
              onClick={() => setView('admin')}
              className={`nav-btn ${view === 'admin' ? 'active' : ''}`}
            >
              <Settings size={20} />
              <span style={{ display: 'none' }} className="sm-inline">Admin</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="container main">
        {view === 'vote' && (
          <div>
            <div className="section-title">
              <h2>Pilih Kandidat Anda</h2>
              <p>Suara Anda menentukan masa depan. Silakan pilih salah satu kandidat di bawah ini.</p>
              {hasVoted && (
                <div className="voted-badge">
                  <CheckCircle2 size={20} />
                  Anda sudah memberikan suara
                </div>
              )}
            </div>

            <div className="candidates-grid">
              {candidates.map(candidate => (
                <div key={candidate.id} className="candidate-card">
                  <div className="card-color-strip" style={{ backgroundColor: candidate.color }}></div>
                  <div className="card-content">
                    <h3 className="card-title">{candidate.name}</h3>
                    <p className="card-desc">{candidate.description}</p>
                    <button
                      onClick={() => handleVote(candidate.id)}
                      disabled={hasVoted}
                      className="btn-vote"
                    >
                      {hasVoted ? 'Sudah Memilih' : 'Pilih Kandidat'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'results' && (
          <div className="results-card">
            <div className="section-title" style={{ marginBottom: '2rem' }}>
              <h2 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <BarChart3 color="var(--primary)" />
                Hasil Perolehan Suara
              </h2>
            </div>
            
            <div>
              {candidates.sort((a, b) => b.votes - a.votes).map(candidate => {
                const totalVotes = candidates.reduce((acc, curr) => acc + curr.votes, 0);
                const percentage = totalVotes === 0 ? 0 : Math.round((candidate.votes / totalVotes) * 100);
                
                return (
                  <div key={candidate.id} className="result-item">
                    <div className="result-header">
                      <span>{candidate.name}</span>
                      <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{candidate.votes} Suara ({percentage}%)</span>
                    </div>
                    <div className="progress-bar-bg">
                      <div 
                        className="progress-bar-fill"
                        style={{ 
                          width: `${percentage}%`,
                          backgroundColor: candidate.color 
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-secondary)' }}>
              Total Suara Masuk: <span style={{ fontWeight: 'bold', color: 'var(--text)' }}>{candidates.reduce((acc, curr) => acc + curr.votes, 0)}</span>
            </div>
          </div>
        )}

        {view === 'admin' && (
          <div className="admin-container">
            <div className="admin-card">
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
                <Settings color="var(--primary)" />
                Pengaturan Sistem
              </h2>
              
              <div className="warning-box">
                <h3 className="warning-title">Reset Data</h3>
                <p className="warning-text">Tindakan ini akan menghapus semua suara dan mengembalikan kandidat ke default.</p>
                <button 
                  onClick={resetSystem}
                  className="btn-reset"
                >
                  Reset Semua Data
                </button>
              </div>

              <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                <h3 style={{ fontWeight: '600', marginBottom: '1rem' }}>Tambah Kandidat Baru</h3>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const name = e.target.name.value;
                  const desc = e.target.desc.value;
                  if (name && desc) {
                    addCandidate(name, desc);
                    e.target.reset();
                  }
                }}>
                  <div className="form-group">
                    <label className="form-label">Nama Kandidat</label>
                    <input name="name" type="text" className="form-input" placeholder="Contoh: Budi Santoso" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Visi / Keterangan</label>
                    <input name="desc" type="text" className="form-input" placeholder="Contoh: Visi Misi..." required />
                  </div>
                  <button type="submit" className="btn-add">
                    <Plus size={18} />
                    Tambah Kandidat
                  </button>
                </form>
              </div>
            </div>

            <div className="admin-card">
              <h3 style={{ fontWeight: 'bold', marginBottom: '1.5rem' }}>Daftar Kandidat</h3>
              <div>
                {candidates.map(candidate => (
                  <div key={candidate.id} className="candidate-list-item">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: candidate.color }}></div>
                      <div>
                        <div style={{ fontWeight: '500' }}>{candidate.name}</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{candidate.votes} suara</div>
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteCandidate(candidate.id)}
                      className="btn-delete"
                      title="Hapus Kandidat"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
