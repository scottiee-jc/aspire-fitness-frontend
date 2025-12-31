import Button from './Button';
import AspireLogoIcon from './AspireLogoIcon';

export default function Header() {
  return (
    <header className="header-fluid"
      style={{
        background: 'linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(249,250,251,0.95) 100%)',
        borderBottom: '1px solid rgba(15,23,42,0.06)',
        boxShadow: '0 6px 30px rgba(16,24,40,0.06)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backdropFilter: 'saturate(120%) blur(6px)'
      }}
    >
      <div className="header-fluid-overlay" aria-hidden="true" />
      <div className="header-content" style={{ maxWidth: '80rem', margin: '0 auto', padding: '2.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo and Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ flexShrink: 0, width: '64px', height: '64px', background: 'linear-gradient(135deg,#2563eb,#1e40af)', borderRadius: '0.75rem', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 18px rgba(30,64,175,0.18)' }}>
            <AspireLogoIcon />
          </div>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: '700', color: '#1e40af', margin: 0, lineHeight: 0.92, marginBottom: '0px' }}>
              Aspire
            </h1>
            <p style={{ fontSize: '0.875rem', color: '#6b7280', fontWeight: '500', margin: 0 }}>Fitness Tracker</p>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ display: 'flex', gap: '0.5rem' }} aria-label="Main navigation">
          <Button variant="secondary" size="sm">
            Dashboard
          </Button>
          <Button variant="secondary" size="sm">
            Workouts
          </Button>
          <Button variant="secondary" size="sm">
            Profile
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button type="button" aria-label="Open menu" aria-expanded="false" style={{ display: 'none', padding: '0.5rem', cursor: 'pointer', borderRadius: '0.5rem', border: 'none', backgroundColor: 'transparent' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
          <svg style={{ width: '24px', height: '24px', color: '#374151' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
