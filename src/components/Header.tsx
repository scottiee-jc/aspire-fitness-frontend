import Button from './Button';
import AspireLogoIcon from './AspireLogoIcon';

export default function Header() {
  return (
    <header style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e5e7eb', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo and Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ flexShrink: 0, width: '40px', height: '40px', background: 'linear-gradient(to bottom right, #2563eb, #1d4ed8)', borderRadius: '0.5rem', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AspireLogoIcon />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1e40af', margin: 0 }}>
              Aspire
            </h1>
            <p style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: '500', margin: 0 }}>Fitness Tracker</p>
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
