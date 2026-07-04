import { useState, useEffect } from "react";
import FieldTypePalette from "./components/FieldTypePalette";
import FieldConfigPanel from "./components/FieldConfigPanel";
import SortableItem from "./components/SortableItem";

import {
  DndContext,
  closestCenter,
} from "@dnd-kit/core";

import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

function App() {
  const [fields, setFields] = useState([]);
  const [selectedFieldId, setSelectedFieldId] = useState(null);

  const [previewMode, setPreviewMode] = useState(false);

  const [formData, setFormData] = useState({});
  const [responses, setResponses] = useState([]);

  // Load saved data
  useEffect(() => {
    const savedFields = localStorage.getItem("fields");
    const savedResponses = localStorage.getItem("responses");

    if (savedFields) setFields(JSON.parse(savedFields));
    if (savedResponses) setResponses(JSON.parse(savedResponses));
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem("fields", JSON.stringify(fields));
  }, [fields]);

  useEffect(() => {
    localStorage.setItem("responses", JSON.stringify(responses));
  }, [responses]);

  const selectedField = fields.find((f) => f.id === selectedFieldId);

  // Add field
  const addField = (type) => {
    const newField = {
      id: Date.now(),
      type,
      label: "Untitled",
      placeholder: "",
      required: false,
    };

    setFields([...fields, newField]);
    setSelectedFieldId(newField.id);
  };

  // Delete field
  const deleteField = (id) => {
    setFields(fields.filter((f) => f.id !== id));
    if (selectedFieldId === id) setSelectedFieldId(null);
  };

  // Handle input
  const handleChange = (id, value) => {
    setFormData({
      ...formData,
      [id]: value,
    });
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    setResponses([...responses, formData]);
    setFormData({});
    alert("Form submitted!");
  };

  // DRAG END
  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = fields.findIndex((f) => f.id === active.id);
    const newIndex = fields.findIndex((f) => f.id === over.id);

    setFields(arrayMove(fields, oldIndex, newIndex));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dynamic Form Builder</h1>

      {/* Toggle */}
      <button
        onClick={() => setPreviewMode(!previewMode)}
        style={{
          padding: "8px 12px",
          marginBottom: "15px",
          background: previewMode ? "green" : "black",
          color: "white",
        }}
      >
        {previewMode ? "Switch to Builder" : "Switch to Preview"}
      </button>

      {/* Field Palette */}
      <FieldTypePalette addField={addField} />

      <hr />

      {/* ================= PREVIEW MODE ================= */}
      {previewMode ? (
        <div>
          <h2>Form Preview</h2>

          <form onSubmit={handleSubmit}>
            {fields.map((field) => (
              <div key={field.id} style={{ marginBottom: "15px" }}>
                <label>
                  {field.label} {field.required && "*"}
                </label>
                <br />

                <input
                  type={field.type === "number" ? "number" : "text"}
                  placeholder={field.placeholder}
                  required={field.required}
                  value={formData[field.id] || ""}
                  onChange={(e) =>
                    handleChange(field.id, e.target.value)
                  }
                  style={{ padding: "8px", width: "300px" }}
                />
              </div>
            ))}

            {fields.length > 0 && <button type="submit">Submit</button>}
          </form>

          <hr />

          <h2>Submitted Responses</h2>

          {responses.map((res, i) => (
            <pre
              key={i}
              style={{ border: "1px solid gray", padding: "10px" }}
            >
              {JSON.stringify(res, null, 2)}
            </pre>
          ))}
        </div>
      ) : (
        // ================= BUILDER MODE =================
        <div>
          <h2>Form Canvas</h2>

          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={fields.map((f) => f.id)}
              strategy={verticalListSortingStrategy}
            >
              {fields.length === 0 ? (
                <p>No fields added yet.</p>
              ) : (
                fields.map((field) => (
                  <SortableItem
                    key={field.id}
                    field={field}
                    selectedFieldId={selectedFieldId}
                    setSelectedFieldId={setSelectedFieldId}
                    deleteField={deleteField}
                  />
                ))
              )}
            </SortableContext>
          </DndContext>

          <hr />

          <FieldConfigPanel
            selectedField={selectedField}
            fields={fields}
            setFields={setFields}
          />
        </div>
      )}
    </div>
  );
}

export default App;