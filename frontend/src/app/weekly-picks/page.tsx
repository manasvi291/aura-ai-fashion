'use client';
import { useState } from 'react';
import { Settings, Check, CalendarHeart, ExternalLink, Loader2 } from 'lucide-react';

export default function WeeklyPicks() {
  const [preferences, setPreferences] = useState<string[]>(['Gen-Z Streetwear vibe']);
  const [isUpdating, setIsUpdating] = useState(false);
  const [updated, setUpdated] = useState(false);
  
  const availableVibes = [
      "Traditional Indian wear",
      "Gen-Z Streetwear vibe",
      "Y2K Vintage fashion",
      "Formal Business attire",
      "Athleisure sporty look"
  ];

  // Specific query mapping to e-commerce searches for specific accuracy
  // Myntra uses exact path-based routes: https://www.myntra.com/[query-with-hyphens]
  const vibeQueryLinks: Record<string, { myntra: string; ajio: string }> = {
      "Traditional Indian wear": {
          myntra: "https://www.myntra.com/ethnic-wear-kurtas-sherwani",
          ajio: "https://www.ajio.com/search/?text=ethnic%20wear%20kurta%20suit"
      },
      "Gen-Z Streetwear vibe": {
          myntra: "https://www.myntra.com/oversized-streetwear-hoodies-cargos",
          ajio: "https://www.ajio.com/search/?text=oversized%20streetwear%20unisex%20hoodie"
      },
      "Y2K Vintage fashion": {
          myntra: "https://www.myntra.com/y2k-retro-vintage-jackets-jeans",
          ajio: "https://www.ajio.com/search/?text=y2k%20vintage%20jacket%20retro"
      },
      "Formal Business attire": {
          myntra: "https://www.myntra.com/formal-business-suits-blazers-shirts",
          ajio: "https://www.ajio.com/search/?text=formal%20business%20suit%20blazer%20trousers"
      },
      "Athleisure sporty look": {
          myntra: "https://www.myntra.com/activewear-sporty-gym-leggings-hoodies",
          ajio: "https://www.ajio.com/search/?text=activewear%20sports%20gym%20joggers"
      }
  };

  const handleToggle = (vibe: string) => {
      setPreferences(prev => 
          prev.includes(vibe) 
              ? prev.filter(p => p !== vibe)
              : [...prev, vibe]
      );
      setUpdated(false);
  };

  const updateAlgorithm = () => {
      setIsUpdating(true);
      setUpdated(false);
      setTimeout(() => {
          setIsUpdating(false);
          setUpdated(true);
      }, 2000);
  };

  return (
    <div className="fade-in">
      <h1 className="heading-xl text-center" style={{ marginBottom: '1rem' }}>
        Weekly <span className="text-gradient">Picks</span>
      </h1>
      <p className="text-center text-lead" style={{ margin: '0 auto 3rem auto' }}>
        Configure your aesthetic preferences and let AI build your weekly wardrobe.
      </p>

      <div className="grid-2">
         {/* Preferences Column */}
         <div className="glass-panel text-center" style={{ textAlign: 'left' }}>
             <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <Settings className="text-gradient" /> Your Aesthetic DNA
             </h2>
             <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Select the vibes you want the AI to curate for you this week.</p>
             
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                 {availableVibes.map((vibe) => {
                     const isSelected = preferences.includes(vibe);
                     return (
                         <div 
                             key={vibe}
                             onClick={() => handleToggle(vibe)}
                             style={{ 
                                 display: 'flex', 
                                 justifyContent: 'space-between', 
                                 alignItems: 'center', 
                                 padding: '1rem', 
                                 background: isSelected ? 'var(--accent-glow)' : 'var(--surface-color)',
                                 border: `1px solid ${isSelected ? 'var(--accent-color)' : 'transparent'}`,
                                 borderRadius: 'var(--radius-md)',
                                 cursor: 'pointer',
                                 transition: 'var(--transition)'
                             }}
                         >
                             <span style={{ fontWeight: isSelected ? '600' : '400' }}>{vibe}</span>
                             {isSelected && <Check size={18} style={{ color: 'var(--text-primary)' }} />}
                         </div>
                     );
                 })}
             </div>
             
             <button onClick={updateAlgorithm} disabled={isUpdating} className="btn-primary" style={{ width: '100%', marginTop: '2rem' }}>
                 {isUpdating ? <><Loader2 size={18} className="animate-spin" /> Training Model...</> : updated ? <><Check size={18} /> Algorithm Updated!</> : 'Update Algorithm'}
             </button>
         </div>

         {/* Generated Picks Column */}
         <div className="glass-panel">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <CalendarHeart className="text-gradient" /> This Week's Drop
            </h2>

            {preferences.length === 0 ? (
                <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                     Select at least one preference to generate weekly picks.
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                     {preferences.map((vibe, idx) => {
                         const links = vibeQueryLinks[vibe] || { myntra: "https://www.myntra.com", ajio: "https://www.ajio.com" };
                         return (
                             <div key={idx} style={{ background: 'var(--surface-color)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                                 <div style={{ height: '120px', background: 'linear-gradient(to right, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.1))', display: 'flex', alignItems: 'center', padding: '0 1.5rem' }}>
                                      <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{vibe}</h3>
                                 </div>
                                 <div style={{ padding: '1.5rem' }}>
                                     <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                                          We found 3 new items fitting your '{vibe}' aesthetic.
                                     </p>
                                     <div style={{ display: 'flex', gap: '0.5rem' }}>
                                          <a href={links.myntra} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ flex: 1, padding: '0.5rem', fontSize: '0.9rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.25rem' }}>
                                              Shop Myntra <ExternalLink size={12} />
                                          </a>
                                          <a href={links.ajio} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ flex: 1, padding: '0.5rem', fontSize: '0.9rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.25rem' }}>
                                              Shop Ajio <ExternalLink size={12} />
                                          </a>
                                     </div>
                                 </div>
                             </div>
                         );
                     })}
                </div>
            )}
         </div>
      </div>
    </div>
  );
}
