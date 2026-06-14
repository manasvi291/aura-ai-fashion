'use client';
import { useState, useRef } from 'react';
import { Upload, ArrowRight, Loader2, Sparkles, ExternalLink } from 'lucide-react';

export default function StyleAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [selectedGender, setSelectedGender] = useState<'all' | 'women' | 'men'>('all');
  
  // Custom DNA Personalization States
  const [bodyStructure, setBodyStructure] = useState<string>('athletic_rectangle');
  const [skinTone, setSkinTone] = useState<string>('auto');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setResults(null);
      setSelectedGender('all');
    }
  };

  const analyzeImage = async () => {
    if (!file) return;
    
    setLoading(true);
    setResults(null);
    
    try {
      const formData = new FormData();
      formData.append('image', file);
      
      const url = `http://localhost:8000/api/analyze-image?body_structure=${bodyStructure}&skin_tone=${skinTone}`;
      const response = await fetch(url, {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Analysis failed');
      }
      
      const data = await response.json();
      setResults(data);
      
      // Auto-set the gender filter tab based on AI detection
      if (data.analysis.predicted_gender === 'Female') {
        setSelectedGender('women');
      } else if (data.analysis.predicted_gender === 'Male') {
        setSelectedGender('men');
      } else {
        setSelectedGender('all');
      }
    } catch (error) {
      console.error('Error analyzing image:', error);
      alert('Error connecting to the AI backend. Ensure the Python FastAPI server is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <h1 className="heading-xl text-center" style={{ marginBottom: '1rem', fontSize: '3rem' }}>
        Style <span className="text-gradient">Analyzer</span>
      </h1>
      <p className="text-center text-lead" style={{ margin: '0 auto 3rem auto' }}>
        Upload a photo of your clothes and our AI will classify its vibe and find matches.
      </p>
      
      <div className="grid-2">
        {/* Upload Column */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', minHeight: '400px' }}>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange} 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
            />
            
            {previewUrl ? (
                <div style={{ width: '100%', textAlign: 'center', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                    <div>
                        <img src={previewUrl} alt="Preview" style={{ maxWidth: '100%', maxHeight: '250px', objectFit: 'contain', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }} />
                        
                        {/* Premium DNA settings Panel */}
                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', margin: '0 0 1.5rem 0', textAlign: 'left' }}>
                             <h3 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-primary)' }}>
                                 <Sparkles size={14} className="text-gradient" /> Personalize Aesthetic DNA
                             </h3>
                             
                             {/* Body Structure Select */}
                             <div style={{ marginBottom: '1rem' }}>
                                 <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: '500' }}>BODY STRUCTURE / SHAPE</label>
                                 <div style={{ display: 'flex', gap: '0.4rem' }}>
                                     {[
                                         { id: 'hourglass_pear', label: 'Hourglass / Pear' },
                                         { id: 'athletic_rectangle', label: 'Athletic / Rect' },
                                         { id: 'slim_oval', label: 'Slim / Oval' }
                                     ].map((b) => (
                                         <button
                                             key={b.id}
                                             type="button"
                                             onClick={() => setBodyStructure(b.id)}
                                             style={{
                                                 flex: 1,
                                                 padding: '0.4rem 0.25rem',
                                                 fontSize: '0.7rem',
                                                 borderRadius: 'var(--radius-md)',
                                                 border: `1px solid ${bodyStructure === b.id ? 'var(--accent-color)' : 'var(--border-color)'}`,
                                                 background: bodyStructure === b.id ? 'var(--accent-glow)' : 'transparent',
                                                 color: bodyStructure === b.id ? 'var(--accent-color)' : 'var(--text-secondary)',
                                                 fontWeight: bodyStructure === b.id ? '600' : '400',
                                                 cursor: 'pointer',
                                                 transition: 'var(--transition)'
                                             }}
                                         >
                                             {b.label}
                                         </button>
                                     ))}
                                 </div>
                             </div>

                             {/* Skin Tone Select */}
                             <div>
                                 <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: '500' }}>SKIN TONE</label>
                                 <div style={{ display: 'flex', gap: '0.4rem' }}>
                                     {[
                                         { id: 'auto', label: 'Auto (AI Scan) ✨' },
                                         { id: 'light', label: 'Light' },
                                         { id: 'medium', label: 'Medium' },
                                         { id: 'dark', label: 'Dark' }
                                     ].map((s) => (
                                         <button
                                             key={s.id}
                                             type="button"
                                             onClick={() => setSkinTone(s.id)}
                                             style={{
                                                 flex: 1,
                                                 padding: '0.4rem 0.25rem',
                                                 fontSize: '0.7rem',
                                                 borderRadius: 'var(--radius-md)',
                                                 border: `1px solid ${skinTone === s.id ? 'var(--accent-color)' : 'var(--border-color)'}`,
                                                 background: skinTone === s.id ? 'var(--accent-glow)' : 'transparent',
                                                 color: skinTone === s.id ? 'var(--accent-color)' : 'var(--text-secondary)',
                                                 fontWeight: skinTone === s.id ? '600' : '400',
                                                 cursor: 'pointer',
                                                 transition: 'var(--transition)'
                                             }}
                                         >
                                             {s.label}
                                         </button>
                                     ))}
                                 </div>
                             </div>
                        </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                         <button onClick={() => fileInputRef.current?.click()} className="btn-secondary">
                             Change Image
                         </button>
                         <button onClick={analyzeImage} disabled={loading} className="btn-primary">
                             {loading ? <><Loader2 size={18} className="animate-spin" /> Analyzing...</> : <><Sparkles size={18} /> Analyze Vibe</>}
                         </button>
                    </div>
                </div>
            ) : (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--border-color)', borderRadius: 'var(--radius-md)', padding: '3rem', cursor: 'pointer', transition: 'var(--transition)', flexGrow: 1 }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent-color)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
                >
                    <Upload size={48} style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }} />
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Upload clothing photo</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>JPEG, PNG up to 10MB</p>
                </div>
            )}
        </div>

        {/* Results Column */}
        <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden' }}>
            {results ? (
                <div className="fade-in">
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Sparkles className="text-gradient" /> Analysis Results
                    </h2>
                    
                    <div style={{ background: 'var(--surface-color)', padding: '1.25rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.4rem' }}>Predicted Vibe</p>
                        <h3 className="text-gradient" style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>
                            {results.analysis.predicted_vibe}
                        </h3>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
                            <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-md)', fontWeight: '500' }}>
                                {results.analysis.confidence_score}% Confidence
                            </span>
                            <span style={{ fontSize: '0.75rem', background: 'var(--accent-glow)', color: 'var(--accent-color)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-md)', fontWeight: 'bold', textTransform: 'capitalize' }}>
                                Skin: {results.analysis.predicted_skin_tone}
                            </span>
                            {results.analysis.body_structure && (
                                <span style={{ fontSize: '0.75rem', background: 'rgba(99, 102, 241, 0.1)', color: '#60a5fa', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-md)', fontWeight: 'bold' }}>
                                    Shape: {results.analysis.body_structure === 'hourglass_pear' ? 'Hourglass/Pear' : results.analysis.body_structure === 'athletic_rectangle' ? 'Athletic/Rectangle' : 'Slim/Oval'}
                                </span>
                            )}
                        </div>
                    </div>

                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', fontStyle: 'italic', fontSize: '0.9rem' }}>
                        {results.recommendations.vibe_overview}
                    </p>

                    {/* Gender Selection Tabs */}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.25rem', background: 'rgba(255,255,255,0.03)', padding: '0.4rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                        {[
                            { id: 'all', label: 'Show All' },
                            { 
                                id: 'women', 
                                label: "Women's Wear", 
                                isDetected: results.analysis.predicted_gender === 'Female' 
                            },
                            { 
                                id: 'men', 
                                label: "Men's Wear", 
                                isDetected: results.analysis.predicted_gender === 'Male' 
                            }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setSelectedGender(tab.id as any)}
                                style={{
                                    flex: 1,
                                    padding: '0.5rem 0.75rem',
                                    borderRadius: 'calc(var(--radius-md) - 2px)',
                                    border: 'none',
                                    background: selectedGender === tab.id ? 'var(--accent-color)' : 'transparent',
                                    color: selectedGender === tab.id ? '#ffffff' : 'var(--text-secondary)',
                                    cursor: 'pointer',
                                    fontWeight: '600',
                                    fontSize: '0.75rem',
                                    transition: 'var(--transition)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.4rem'
                                }}
                            >
                                {tab.label}
                                {tab.isDetected && (
                                    <span style={{ fontSize: '0.65rem', background: selectedGender === tab.id ? 'rgba(255,255,255,0.2)' : 'rgba(99, 102, 241, 0.2)', color: selectedGender === tab.id ? '#ffffff' : 'var(--accent-color)', padding: '0.1rem 0.4rem', borderRadius: '10px', fontWeight: 'bold' }}>
                                        AI Detected ✨
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Recommendation Columns */}
                    <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: selectedGender === 'all' ? '1fr 1fr' : '1fr' }}>
                        {['women', 'men']
                            .filter((g) => selectedGender === 'all' || selectedGender === g)
                            .map((gender) => (
                                <div key={gender} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.25rem', textAlign: 'left' }}>
                                    <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem', color: 'var(--accent-color)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                       <span>{results.recommendations[gender].style_title}</span>
                                       {results.analysis.predicted_gender === (gender === 'women' ? 'Female' : 'Male') && (
                                           <span style={{ fontSize: '0.7rem', background: 'var(--accent-glow)', color: 'var(--accent-color)', padding: '0.15rem 0.4rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--accent-color)', fontWeight: 'bold' }}>
                                               AI Match ✨
                                           </span>
                                       )}
                                    </h3>
                                    
                                    <h4 style={{ fontSize: '0.75rem', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Styling Tips</h4>
                                    <ul style={{ listStylePosition: 'inside', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: '1.7', fontSize: '0.8rem' }}>
                                        {results.recommendations[gender].style_tips.map((tip: string, i: number) => (
                                            <li key={i}>{tip}</li>
                                        ))}
                                    </ul>

                                    <h4 style={{ fontSize: '0.75rem', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Shop Looks</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                                        {results.recommendations[gender].buy_links.map((link: any, i: number) => (
                                             <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface-color)', padding: '0.55rem 0.75rem', borderRadius: 'var(--radius-md)', transition: 'var(--transition)', fontSize: '0.75rem' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} onMouseLeave={(e) => e.currentTarget.style.background = 'var(--surface-color)'}>
                                                 <span style={{ fontWeight: '500' }}>{link.name}</span>
                                                 <ExternalLink size={12} style={{ color: 'var(--text-secondary)' }} />
                                             </a>
                                        ))}
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                     {loading ? (
                          <div style={{ textAlign: 'center' }}>
                              <Loader2 size={48} className="animate-spin text-gradient" style={{ marginBottom: '1rem', margin: '0 auto' }} />
                              <p>Running CLIP Zero-Shot Classification...</p>
                          </div>
                     ) : (
                          <div style={{ textAlign: 'center', opacity: 0.5 }}>
                              <Sparkles size={48} style={{ marginBottom: '1rem', margin: '0 auto' }} />
                              <p>Upload an image to see deep learning analysis</p>
                          </div>
                     )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
