import { useState, useEffect, useRef } from 'react';

function TaskForm({ onAddTask, onUpdateTask, editingTask, onCancelEdit }) {
  const [text, setText] = useState('');
  const inputRef = useRef(null);

  const isEditing = editingTask !== null;

  useEffect(() => {
    if (editingTask) {
      setText(editingTask.text);
      inputRef.current?.focus();
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedText = text.trim();

    if (!trimmedText) {
      return;
    }

    if (isEditing) {
      onUpdateTask(editingTask.id, trimmedText);
    } else {
      onAddTask(trimmedText);
    }

    setText('');
    inputRef.current?.focus();
  };

  const handleCancel = () => {
    setText('');
    onCancelEdit();
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">
            {isEditing ? 'Modifier la tâche' : 'Nouvelle tâche'}
          </span>
        </label>
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Que voulez-vous faire ?"
            className="input input-bordered flex-1"
            autoFocus
          />
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!text.trim()}
          >
            {isEditing ? 'Modifier' : 'Ajouter'}
          </button>
          {isEditing && (
            <button
              type="button"
              onClick={handleCancel}
              className="btn btn-ghost"
            >
              Annuler
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

export default TaskForm;
