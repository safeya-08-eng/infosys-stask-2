function FieldConfigPanel({ selectedField, fields, setFields }) {
  if (!selectedField) return <p>Select a field</p>;

  const updateField = (key, value) => {
    const updated = fields.map((f) =>
      f.id === selectedField.id ? { ...f, [key]: value } : f
    );

    setFields(updated);
  };

  return (
    <div style={{ border: "1px solid black", padding: "10px" }}>
      <h3>Field Settings</h3>

      <input
        value={selectedField.label}
        onChange={(e) => updateField("label", e.target.value)}
        placeholder="Label"
      />

      <br />

      <label>
        <input
          type="checkbox"
          checked={selectedField.required}
          onChange={(e) => updateField("required", e.target.checked)}
        />
        Required
      </label>
    </div>
  );
}

export default FieldConfigPanel;