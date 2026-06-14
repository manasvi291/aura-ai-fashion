import React, { useState, ChangeEvent, FormEvent } from 'react';

interface Suggestion {
  retailer: string;
  url: string;
  title: string;
}

interface AnalysisResult {
  gender: string;
  skin_tone: string;
  style_tags: string[];
  suggestions: Suggestion[];
}

export const ImageUpload: React.FC<{ onResult: (data: AnalysisResult) => void }> = ({ onResult }) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setError('');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please select an image first.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const form = new FormData();
      form.append('image', file);
      const res = await fetch('/api/analyze-image', {
        method: 'POST',
        body: form,
      });
      if (!res.ok) throw new Error('Server responded with error');
      const data = await res.json();
      if (data.status === 'success') {
        onResult(data);
      } else {
        throw new Error('Analysis failed');
      }
    } catch (err: any) {
      setError(err.message || 'Unexpected error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="glass-panel p-4 rounded-lg shadow-lg">
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
        <label className="cursor-pointer bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-md hover:opacity-90 transition">
          Choose Image
          <input type="file" accept="image/*" className="hidden" onChange={handleChange} />
        </label>
        {preview && (
          <img src={preview} alt="preview" className="max-w-sm rounded-md border border-gray-200" />
        )}
        <button
          type="submit"
          disabled={loading}
          className="bg-gradient-to-r from-emerald-500 to-emerald-700 text-white px-6 py-2 rounded-md hover:opacity-90 transition"
        >
          {loading ? 'Analyzing…' : 'Analyze Image'}
        </button>
        {error && <p className="text-red-500">{error}</p>}
      </form>
    </section>
  );
};
