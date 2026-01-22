export default function PortfolioPage() {
  return (
    <div style={{ padding: '4rem 5%', textAlign: 'center', backgroundColor: '#1a1a1a', color: 'white', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '3rem', color: '#F4CA78' }}>COOLEST CASES</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} style={{ height: '300px', backgroundColor: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' }}>
            <span style={{ opacity: 0.5 }}>Project {i} Placeholder</span>
          </div>
        ))}
      </div>
    </div>
  );
}
