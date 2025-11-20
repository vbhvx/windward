import React, { useState } from 'react';
import { ArrowLeft, LifeBuoy, RotateCcw, Save } from 'lucide-react';
import { BUILT_IN_DEFAULTS, loadDefaults, resetDefaults, saveDefaults } from '../defaults';

export const SettingsPage: React.FC = () => {
  const [cutoffTime, setCutoffTime] = useState(() => loadDefaults().cutoffTime);
  const [dayAhead, setDayAhead] = useState(() => loadDefaults().dayAhead);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveDefaults({ cutoffTime, dayAhead });
    setNotice(`Saved. The dashboard now opens at ${cutoffTime}, ${dayAhead ? 'day ahead' : 'same day'}.`);
  };

  const handleReset = () => {
    resetDefaults();
    setCutoffTime(BUILT_IN_DEFAULTS.cutoffTime);
    setDayAhead(BUILT_IN_DEFAULTS.dayAhead);
    setNotice('Reset to 10:00, day ahead.');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1 className="brand-title">Settings</h1>
          <p className="brand-subtitle">Defaults for the dashboard, saved in this browser.</p>
        </div>
        <a href="/replay" className="badge badge-dim" style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}>
          <ArrowLeft size={13} />
          Back to the dashboard
        </a>
      </header>

      <form className="glass-card" onSubmit={handleSave} style={{ padding: '24px', display: 'grid', gap: '20px', maxWidth: '560px' }}>
        <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Dashboard defaults</h2>

        <label style={{ display: 'grid', gap: '6px' }}>
          <span>Cutoff time (London)</span>
          <input type="time" required className="input-styled" value={cutoffTime} onChange={(e) => setCutoffTime(e.target.value)} style={{ minHeight: '44px' }} />
        </label>

        <fieldset style={{ border: 0, padding: 0, margin: 0, display: 'grid', gap: '8px' }}>
          <legend style={{ marginBottom: '6px' }}>Cutoff day</legend>
          <label style={{ display: 'flex', gap: '8px', alignItems: 'center', minHeight: '32px' }}>
            <input type="radio" name="day" checked={dayAhead} onChange={() => setDayAhead(true)} />
            Day ahead: the day before delivery
          </label>
          <label style={{ display: 'flex', gap: '8px', alignItems: 'center', minHeight: '32px' }}>
            <input type="radio" name="day" checked={!dayAhead} onChange={() => setDayAhead(false)} />
            Same day: the delivery day itself
          </label>
        </fieldset>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '6px', minHeight: '44px' }}>
            <Save size={16} /> Save the defaults
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset} style={{ display: 'flex', alignItems: 'center', gap: '6px', minHeight: '44px' }}>
            <RotateCcw size={16} /> Reset
          </button>
        </div>
        <p role="status" style={{ margin: 0, minHeight: '1.4em', color: 'var(--text-secondary, inherit)' }}>{notice}</p>
      </form>

      <a href="/docs" className="glass-card" style={{ padding: '20px 24px', marginTop: '16px', maxWidth: '560px', display: 'flex', gap: '12px', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
        <LifeBuoy size={20} />
        <span><strong>Help and support</strong> · read the docs, report a bug or contact the team</span>
      </a>
    </div>
  );
};
