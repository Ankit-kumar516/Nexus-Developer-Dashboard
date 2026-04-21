const user = {
  name: 'Ankit Kumar',
  role: 'Software Engineer',
  bio: 'Passionate about creating innovative solutions',
  isAvailable: true,
};

const jobs = [
  {
    id: 1,
    title: 'Data Scientist',
    company: 'Google',
    location: 'Bangalore',
    salary: '$120,000',
    isNew: true,
  },
  {
    id: 2,
    title: 'Frontend Developer',
    company: 'Facebook',
    location: 'Noida',
    salary: '$100,000',
    isNew: true,
  },
  {
    id: 3,
    title: 'Backend Developer',
    company: 'Amazon',
    location: 'Gurgaon',
    salary: '$110,000',
    isNew: false,
  },
  {
    id: 4,
    title: 'Full Stack Developer',
    company: 'Microsoft',
    location: 'Hyderabad',
    salary: '$130,000',
    isNew: true,
  },
];

function Header() {
  return (
    <header style={{ backgroundColor: '#111827', color: '#fff', padding: '24px 32px' }}>
      <h1 style={{ margin: 0 }}>Nexus Developer Dashboard</h1>
      <p style={{ margin: '8px 0 0', color: '#cbd5e1' }}>Roles, profile, and open opportunities in one place.</p>
    </header>
  );
}

function Footer() {
  return (
    <footer style={{ backgroundColor: '#111827', color: '#e5e7eb', padding: '16px 32px', textAlign: 'center' }}>
      <p style={{ margin: 0 }}>&copy; 2026 Nexus Developer Dashboard</p>
    </footer>
  );
}

function ProfileSection() {
  return (
    <section style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 10px 30px rgba(15, 23, 42, 0.08)' }}>
      <h2 style={{ marginTop: 0 }}>Profile</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Role:</strong> {user.role}</p>
      <p><strong>Bio:</strong> {user.bio}</p>
      <p>
        <strong>Status:</strong> {user.isAvailable ? 'Available for new opportunities' : 'Not available for new opportunities'}
      </p>
    </section>
  );
}

function JobCard({ job }) {
  return (
    <article style={{ border: '1px solid #e2e8f0', borderRadius: 14, padding: 18, background: '#fff' }}>
      <h3 style={{ marginTop: 0, marginBottom: 8 }}>{job.title}</h3>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Salary:</strong> {job.salary}</p>
      {job.isNew && <span style={{ color: '#15803d', fontWeight: 700 }}>New</span>}
    </article>
  );
}

function JobBoard() {
  return (
    <section>
      <h2>Job Board</h2>
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <Header />
      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 16px', display: 'grid', gap: 24 }}>
        <ProfileSection />
        <JobBoard />
      </main>
      <Footer />
    </>
  );
}

export default App;