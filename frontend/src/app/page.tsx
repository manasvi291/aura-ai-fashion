import Link from 'next/link';
import { ArrowRight, Sparkles, Zap, TrendingUp } from 'lucide-react';

export default function Home() {
  const trendingStyles = [
    { 
        title: "Y2K Vintage", 
        trend: "+24% this week", 
        color: "linear-gradient(135deg, #f472b6, #db2777)",
        tag: "Y2K",
        sub: "RETRO GLAM"
    },
    { 
        title: "Gen-Z Streetwear", 
        trend: "+18% this week", 
        color: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
        tag: "STREET",
        sub: "URBAN STYLE"
    },
    { 
        title: "Indie Traditional", 
        trend: "+12% this week", 
        color: "linear-gradient(135deg, #10b981, #047857)",
        tag: "INDIE",
        sub: "ETHNIC WEAR"
    },
  ];

  return (
    <div className="fade-in" style={{ padding: '0 0 4rem 0', textAlign: 'center' }}>
      
      <h1 className="heading-xl fade-in delay-1">
        Redefine your <span className="text-gradient">Fashion Vibe</span>
      </h1>
      
      <p className="text-lead fade-in delay-2" style={{ margin: '0 auto 3rem auto' }}>
        Aura is your personal AI stylist. Upload a photo of your clothes, and our deep learning models will classify your aesthetic and curate a complete look with instant purchase links.
      </p>

      <div className="fade-in delay-3" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '5rem' }}>
        <Link href="/style-analyzer" className="btn-primary">
          Try AI Analyzer <ArrowRight size={18} />
        </Link>
        <Link href="/weekly-picks" className="btn-secondary">
          View Weekly Picks
        </Link>
      </div>

      {/* Trending Aesthetics Gallery */}
      <div className="fade-in delay-3" style={{ textAlign: 'left', marginBottom: '5rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp className="text-gradient" /> Trending Aesthetics This Week
          </h2>
          <div className="grid-3">
              {trendingStyles.map((style, i) => (
                  <div key={i} className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
                      
                      {/* Premium High-Fashion Editorial Card Header */}
                      <div style={{ 
                          background: style.color, 
                          height: '140px', 
                          position: 'relative', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          overflow: 'hidden' 
                      }}>
                          {/* Subtle Grid Pattern Overlay */}
                          <div style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              right: 0,
                              bottom: 0,
                              backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)',
                              backgroundSize: '12px 12px',
                              opacity: 0.8
                          }}></div>
                          
                          {/* Stylized Large Background Typography Watermark */}
                          <div style={{
                              fontSize: '3.5rem',
                              fontWeight: '900',
                              letterSpacing: '0.05em',
                              color: 'rgba(255, 255, 255, 0.12)',
                              fontFamily: 'Impact, sans-serif',
                              userSelect: 'none',
                              position: 'absolute',
                              transform: 'scale(1.2) rotate(-5deg)'
                          }}>
                              {style.tag}
                          </div>

                          {/* Elegant Central Glassmorphic Fashion Tag */}
                          <div style={{
                              background: 'rgba(255, 255, 255, 0.1)',
                              backdropFilter: 'blur(8px)',
                              WebkitBackdropFilter: 'blur(8px)',
                              border: '1px solid rgba(255,255,255,0.25)',
                              padding: '0.4rem 1rem',
                              borderRadius: '4px',
                              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                              textAlign: 'center',
                              zIndex: 2,
                              transform: 'rotate(1deg)'
                          }}>
                              <div style={{ fontSize: '0.8rem', fontWeight: '800', letterSpacing: '0.15em', color: '#ffffff', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
                                  {style.tag}
                              </div>
                              <div style={{ fontSize: '0.5rem', fontWeight: '600', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.8)', marginTop: '0.1rem', textTransform: 'uppercase' }}>
                                  {style.sub}
                              </div>
                          </div>
                      </div>

                      <div style={{ padding: '1.5rem' }}>
                          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{style.title}</h3>
                          <div style={{ display: 'inline-block', background: 'var(--surface-color)', color: '#10b981', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', fontWeight: 'bold' }}>
                              {style.trend}
                          </div>
                      </div>
                  </div>
              ))}
          </div>
      </div>

      <div className="grid-3 fade-in delay-3 text-left">
        <div className="glass-panel" style={{ textAlign: 'left' }}>
          <Zap size={24} className="text-gradient" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>Zero-Shot Recognition</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
             Utilizing deep learning models, Aura natively understands complex fashion spaces like "Gen-Z Streetwear" without custom model training.
          </p>
        </div>
        
        <div className="glass-panel" style={{ textAlign: 'left' }}>
          <Sparkles size={24} className="text-gradient" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>Smart Connections</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
            Aura doesn't just categorize; it maps your vibe to direct purchase links from top retailers like Myntra and Ajio.
          </p>
        </div>

        <div className="glass-panel" style={{ textAlign: 'left' }}>
          <ArrowRight size={24} className="text-gradient" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>Weekly Curations</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
            Set your preferences and receive carefully assembled weekly fashion updates tailored specifically to your aesthetic DNA.
          </p>
        </div>
      </div>
    </div>
  );
}
