function FieldConfigPanel({ selectedField }) {
  if (!selectedField) {
    return <p>Select a field to configure.</p>;
  }

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        marginTop: "20px",
      }}
    >
      <h2>{selectedField.type} Configuration</h2>

      {selectedField.properties?.map((property, index) => (
        <div key={index} style={{ marginBottom: "10px" }}>
          <label>{property.name}</label>
          <br />

          <input
            type="text"
            placeholder={property.type}
          />
        </div>
      ))}
    </div>
  );
}

export default FieldConfigPanel;