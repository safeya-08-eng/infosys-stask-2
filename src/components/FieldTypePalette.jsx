function FieldTypePalette({ addField }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <button onClick={() => addField("text")}>Text</button>
      <button onClick={() => addField("email")}>Email</button>
      <button onClick={() => addField("number")}>Number</button>
      <button onClick={() => addField("checkbox")}>Checkbox</button>
      <button onClick={() => addField("dropdown")}>Dropdown</button>
    </div>
  );
}

export default FieldTypePalette;