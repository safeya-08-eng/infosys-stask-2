import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function SortableItem({
  field,
  selectedFieldId,
  setSelectedFieldId,
  deleteField,
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: field.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    border:
      selectedFieldId === field.id
        ? "2px solid blue"
        : "1px solid gray",
    padding: "10px",
    marginBottom: "10px",
    position: "relative",
    background: "white",
    cursor: "grab",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => setSelectedFieldId(field.id)}
    >
      <strong>{field.label}</strong>
      <br />
      <small>{field.type}</small>

      <button
        onClick={(e) => {
          e.stopPropagation();
          deleteField(field.id);
        }}
        style={{
          position: "absolute",
          right: "10px",
          top: "10px",
          background: "red",
          color: "white",
          border: "none",
        }}
      >
        X
      </button>
    </div>
  );
}

export default SortableItem;