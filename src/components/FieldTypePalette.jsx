import { useEffect, useState } from "react";
import axios from "axios";

function FieldTypePalette({ addField }) {
  const [fieldTypes, setFieldTypes] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/field-types")
      .then((response) => {
        setFieldTypes(response.data);
      })
      .catch((error) => {
        console.error("Error fetching field types:", error);
      });
  }, []);

  return (
    <div>
      {fieldTypes.map((field) => (
        <button
          key={field.type}
          onClick={() => addField(field)}
          style={{
            margin: "5px",
            padding: "10px",
          }}
        >
          {field.type}
        </button>
      ))}
    </div>
  );
}

export default FieldTypePalette;