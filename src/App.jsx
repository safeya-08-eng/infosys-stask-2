import { useState } from "react";
import FieldTypePalette from "./components/FieldTypePalette";
import FieldConfigPanel from "./components/FieldConfigPanel";

function App() {
  const [fields, setFields] = useState([]);
  const [selectedField, setSelectedField] = useState(null);

  const addField = (field) => {
    setFields([...fields, field]);
    setSelectedField(field);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dynamic Form Builder</h1>

      <FieldTypePalette addField={addField} />

      <hr />

      <h2>Form Canvas</h2>

      {fields.length === 0 ? (
        <p>No fields added yet.</p>
      ) : (
        fields.map((field, index) => (
          <div
            key={index}
            onClick={() => setSelectedField(field)}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
              cursor: "pointer",
            }}
          >
            {field.type} Field
          </div>
        ))
      )}

      <FieldConfigPanel selectedField={selectedField} />
    </div>
  );
}

export default App;