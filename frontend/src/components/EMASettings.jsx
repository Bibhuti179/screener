import React from "react";

export default function EMASettings({ settings, onChange }) {

  const handleChange = (key, value) => {
    onChange({
      ...settings,
      [key]: value,
    });
  };

  return (
    <div className="sub-card">
      <h4>EMA</h4>

      <label>Length</label>
      <input
        type="number"
        value={settings.length}
        onChange={(e) => handleChange("length", Number(e.target.value))}
      />

      <label>Source</label>
      <select
        value={settings.source}
        onChange={(e) => handleChange("source", e.target.value)}
      >
        <option value="close">Close</option>
        <option value="open">Open</option>
        <option value="high">High</option>
        <option value="low">Low</option>
      </select>

      <label>Offset</label>
      <input
        type="number"
        value={settings.offset}
        onChange={(e) => handleChange("offset", Number(e.target.value))}
      />

      <label>Smoothing Line</label>
      <select
        value={settings.smoothing}
        onChange={(e) => handleChange("smoothing", e.target.value)}
      >
        <option value="SMA">SMA</option>
        <option value="EMA">EMA</option>
      </select>

      <label>Smoothing Length</label>
      <input
        type="number"
        value={settings.smoothingLength}
        onChange={(e) =>
          handleChange("smoothingLength", Number(e.target.value))
        }
      />
    </div>
  );
}