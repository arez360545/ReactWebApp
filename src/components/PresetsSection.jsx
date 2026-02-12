import React from 'react';
import { categoryColors, categoryEmojis } from '../utils/constants';

const PresetsSection = ({
  presets,
  presetName,
  setPresetName,
  presetAmount,
  setPresetAmount,
  presetCategory,
  setPresetCategory,
  presetNote,
  setPresetNote,
  onApplyPreset,
  onAddPreset,
  onDeletePreset
}) => {
  return (
    <section className="presets-section">
      <h2>⚡ Quick Presets</h2>

      {presets.length === 0 ? (
        <p className="empty-state">No presets yet. Add one below!</p>
      ) : (
        <div className="presets-grid">
          {presets.map(preset => (
            <div key={preset.id} className="preset-item">
              <button
                onClick={() => onApplyPreset(preset)}
                className="preset-btn"
                style={{ background: categoryColors[preset.category] }}
              >
                <span className="preset-amount">₹{preset.amount}</span>
                <span className="preset-name">{preset.name}</span>
              </button>
              <button
                onClick={() => onDeletePreset(preset.id)}
                className="preset-delete"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={onAddPreset} className="preset-form">
        <input
          type="text"
          placeholder="Preset name"
          value={presetName}
          onChange={(e) => setPresetName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={presetAmount}
          onChange={(e) => setPresetAmount(e.target.value)}
          required
        />
        <select
          value={presetCategory}
          onChange={(e) => setPresetCategory(e.target.value)}
        >
          {Object.keys(categoryColors).map(cat => (
            <option key={cat} value={cat}>
              {categoryEmojis[cat]} {cat}
            </option>
          ))}
        </select>
        <button type="submit" className="btn-success">
          Add Preset
        </button>
      </form>
    </section>
  );
};

export default PresetsSection;
