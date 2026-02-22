import { useState, useMemo } from 'react';
import LABS from './labsData';

const FIELDS = ['All', ...new Set(LABS.map(l => l.field))];

function LabsScreen({ profile }) {
  const [search, setSearch] = useState('');
  const [filterField, setFilterField] = useState(profile.major || 'All');
  const [selectedLab, setSelectedLab] = useState(null);
  const [emailText, setEmailText] = useState('');
  const [copied, setCopied] = useState(false);

  const filteredLabs = useMemo(() => {
    return LABS.filter(lab => {
      const matchField = filterField === 'All' || lab.field === filterField;
      const matchSearch = !search ||
        lab.name.toLowerCase().includes(search.toLowerCase()) ||
        lab.pi.toLowerCase().includes(search.toLowerCase()) ||
        lab.description.toLowerCase().includes(search.toLowerCase()) ||
        lab.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      return matchField && matchSearch;
    });
  }, [search, filterField]);

  const generateTemplate = (lab) => {
    const profLastName = lab.pi?.split(' ').pop() || 'Professor';
    return `Subject: Research Opportunity Inquiry — ${profile.major || 'Research'} at ${lab.university}

Dear Professor ${profLastName},

My name is ${profile.name || '[Your Name]'}, a ${profile.year || '[Your Year]'} at ${profile.school || '[Your School]'}${profile.gpa ? ` with a ${profile.gpa} GPA` : ''}. I am writing to express my strong interest in joining your lab, ${lab.name}, as a ${profile.looking || 'research intern'}.

I have been following your work on ${lab.tags.slice(0, 2).join(' and ')}, and I am particularly drawn to your research focus: ${lab.description} This aligns closely with my background in ${profile.major || '[Your Field]'}${profile.research ? `, where I have ${profile.research}` : ''}.

${profile.skills ? `My technical skills include ${profile.skills}, which I believe would allow me to contribute meaningfully to your ongoing projects.` : `I am eager to contribute to your research and am willing to commit significant time and effort to your lab's work.`}

I would be grateful for the opportunity to speak with you about any available positions. I have attached my resume for your reference and am happy to provide any additional materials. Thank you so much for your time and consideration.

Best regards,
${profile.name || '[Your Name]'}
${profile.school || '[Your School]'}`;
  };

  const openLab = (lab) => {
    setSelectedLab(lab);
    setEmailText(generateTemplate(lab));
  };

  const openInGmail = () => {
    const lines = emailText.split('\n');
    const subjectLine = lines.find(l => l.startsWith('Subject:')) || '';
    const subject = subjectLine.replace('Subject:', '').trim();
    const body = emailText.replace(subjectLine, '').trim();
    window.open(
      `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(selectedLab?.email || '')}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      '_blank'
    );
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(emailText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const missingFields = [
    !profile.name && 'name',
    !profile.school && 'school',
    !profile.year && 'year',
    !profile.major && 'field of interest',
    !profile.looking && 'what you\'re looking for',
  ].filter(Boolean);

  return (
    <div className="screen labs-screen">
      <div className="screen-header">
        <h1>Research Labs in {filterField === 'All' ? 'All Fields' : filterField}</h1>
        <p>{filteredLabs.length} of {LABS.length} curated US research labs · Real professors & contact info</p>
      </div>

      {missingFields.length > 0 && (
        <div style={{
          background: '#fffbeb', border: '1.5px solid #f59e0b', borderRadius: '10px',
          padding: '14px 18px', marginBottom: '24px', fontSize: '14px', color: '#92400e'
        }}>
          ⚠️ Your profile is missing: <strong>{missingFields.join(', ')}</strong>. Go back to <strong>My Profile</strong> to fill these in for better emails.
        </div>
      )}

      <div className="filters-bar">
        <input
          className="search-input"
          placeholder="Search by lab name, professor, or topic..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div style={{ marginBottom: '8px', fontSize: '12px', fontWeight: '700', color: '#999', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Filter by Field
        </div>
        <div className="uni-filters">
          {FIELDS.map(f => (
            <button
              key={f}
              className={`filter-chip ${filterField === f ? 'active' : ''}`}
              onClick={() => setFilterField(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <p style={{ color: '#666', marginBottom: '16px', fontSize: '14px' }}>{filteredLabs.length} labs found</p>

      <div className="labs-grid">
        {filteredLabs.map((lab, i) => (
          <div key={lab.id} className="lab-card">
            <div className="lab-card-header">
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="lab-rank">#{i + 1}</div>
                <h3 className="lab-name">{lab.name}</h3>
                <p style={{ fontSize: '13px', color: '#2d6a4f', fontWeight: '600', marginTop: '4px' }}>
                  👤 {lab.pi}
                </p>
                <p className="lab-meta">{lab.university}</p>
                {lab.email && (
                  <p style={{ fontSize: '12px', color: '#999', marginTop: '2px' }}>✉ {lab.email}</p>
                )}
              </div>
              <button className="email-btn" onClick={() => openLab(lab)}>
                ✉ View Email
              </button>
            </div>

            <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.6', margin: '12px 0' }}>
              {lab.description}
            </p>

            <div className="tags">
              {lab.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}

        {filteredLabs.length === 0 && (
          <div className="empty-state" style={{ gridColumn: '1/-1' }}>
            <p>No labs match your search. Try different keywords.</p>
            <button
              onClick={() => { setSearch(''); setFilterField('All'); }}
              style={{ marginTop: '12px', padding: '8px 20px', background: '#2d6a4f', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {selectedLab && (
        <div className="modal-overlay" onClick={() => setSelectedLab(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedLab(null)}>✕</button>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>
              Email to Prof. {selectedLab.pi}
            </h2>
            <p style={{ fontSize: '13px', color: '#666', marginBottom: '16px' }}>
              {selectedLab.name} · {selectedLab.university}
            </p>

            <textarea
              className="email-textarea"
              value={emailText}
              onChange={e => setEmailText(e.target.value)}
              rows={18}
            />

            <div style={{ fontSize: '12px', color: '#f59e0b', marginBottom: '12px' }}>
              ✏️ Review and personalize before sending.
            </div>

            <div className="modal-actions">
              <button className="modal-btn copy" onClick={copyEmail}>
                {copied ? '✓ Copied!' : '📋 Copy Email'}
              </button>
              <button className="modal-btn gmail" onClick={openInGmail}>
                📧 Open in Gmail
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LabsScreen;