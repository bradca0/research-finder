const FIELDS = [
  'Computer Science', 'Biology', 'Healthcare & Medicine',
  'Economics', 'Public Policy', 'Bioengineering',
  'Neuroscience', 'Data Science', 'Physics',
  'Chemistry', 'Environmental Science', 'Psychology',
  'Mathematics', 'Political Science', 'Sociology'
];

function ProfileScreen({ profile, setProfile, onSubmit }) {
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const isComplete = profile.name && profile.major && profile.looking;

  return (
    <div className="screen profile-screen">
      <div className="screen-header">
        <h1>Tell us about yourself</h1>
        <p>We'll use this to find the best labs for you and generate personalized emails.</p>
      </div>

      <div className="form-card">
        <div className="form-grid">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              placeholder="e.g. Brad Cao"
            />
          </div>

          <div className="form-group">
            <label>School</label>
            <input
              name="school"
              value={profile.school}
              onChange={handleChange}
              placeholder="e.g. University of Maryland"
            />
          </div>

          <div className="form-group">
            <label>Year</label>
            <select name="year" value={profile.year} onChange={handleChange}>
              <option value="">Select year</option>
              <option>High School Freshman</option>
              <option>High School Sophomore</option>
              <option>High School Junior</option>
              <option>High School Senior</option>
              <option>College Freshman</option>
              <option>College Sophomore</option>
              <option>College Junior</option>
              <option>College Senior</option>
              <option>Graduate Student</option>
            </select>
          </div>

          <div className="form-group">
            <label>GPA (optional)</label>
            <input
              name="gpa"
              value={profile.gpa}
              onChange={handleChange}
              placeholder="e.g. 4.0"
            />
          </div>

          <div className="form-group full-width">
            <label>Field of Interest *</label>
            <select name="major" value={profile.major} onChange={handleChange}>
              <option value="">Select your field</option>
              {FIELDS.map(f => <option key={f}>{f}</option>)}
            </select>
          </div>

          <div className="form-group full-width">
            <label>Research Experience</label>
            <textarea
              name="research"
              value={profile.research}
              onChange={handleChange}
              placeholder="Describe any research experience, projects, or academic work you've done..."
              rows={4}
            />
          </div>

          <div className="form-group full-width">
            <label>Skills & Tools</label>
            <input
              name="skills"
              value={profile.skills}
              onChange={handleChange}
              placeholder="e.g. Python, R, machine learning, data analysis, lab techniques"
            />
          </div>

          <div className="form-group full-width">
            <label>What are you looking for? *</label>
            <select name="looking" value={profile.looking} onChange={handleChange}>
              <option value="">Select one</option>
              <option>Research internship (paid)</option>
              <option>Volunteer research position</option>
              <option>PhD mentorship</option>
              <option>Summer research program</option>
              <option>General research opportunity</option>
            </select>
          </div>
        </div>

        <button
          className={`submit-btn ${isComplete ? 'active' : 'disabled'}`}
          onClick={isComplete ? onSubmit : undefined}
          disabled={!isComplete}
        >
          Find Research Labs →
        </button>

        {!isComplete && (
          <p className="required-note">* Please fill in Name, Field of Interest, and What you're looking for</p>
        )}
      </div>
    </div>
  );
}

export default ProfileScreen;
