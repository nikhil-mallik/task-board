/* eslint-disable react-refresh/only-export-components */
// Modal form used for creating and editing tasks with validation and assignee selection.
import { useState, useContext, useEffect, useRef, useCallback } from 'react';
import { UserContext } from '../context/UserContext';
import withLogger from '../hoc/withLogger.jsx';
import { FORM_LABELS, BUTTON_LABELS, ERROR_MESSAGES } from '../constants/appConstants';

function TaskForm({ onAddTask, editingTask, onUpdateTask, onCancel }) {
  const [title, setTitle] = useState(editingTask ? editingTask.title : '');
  const [description, setDescription] = useState(editingTask ? editingTask.description : '');
  const [assignedTo, setAssignedTo] = useState(editingTask ? editingTask.assignedTo || '' : '');
  const [errors, setErrors] = useState({});

  // Dialog ref for modal control
  const dialogRef = useRef(null);

  // Consume user data from global UserContext
  const { users, loading, error } = useContext(UserContext);

  // Auto-open the dialog when editing a task
  useEffect(() => {
    if (editingTask && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [editingTask]);

  const openDialog = () => {
    if (dialogRef.current) {
      dialogRef.current.showModal();
    }
  };

  const closeDialog = useCallback(() => {
    if (dialogRef.current) {
      dialogRef.current.close();
    }
    setTitle('');
    setDescription('');
    setAssignedTo('');
    setErrors({});
    if (editingTask && onCancel) {
      onCancel();
    }
  }, [editingTask, onCancel]);

  // Handle native dialog cancel event (Escape key)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e) => {
      e.preventDefault();
      closeDialog();
    };

    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [closeDialog]);

  // Close dialog when clicking on the backdrop
  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      closeDialog();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();
    const newErrors = {};

    if (!trimmedTitle) {
      newErrors.title = ERROR_MESSAGES.EMPTY_TITLE;
    }
    if (!trimmedDescription) {
      newErrors.description = ERROR_MESSAGES.EMPTY_DESC;
    }
    if (!assignedTo) {
      newErrors.assignedTo = ERROR_MESSAGES.EMPTY_ASSIGNEE;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editingTask) {
      // Update Mode
      onUpdateTask(editingTask.id, {
        title: trimmedTitle,
        description: trimmedDescription,
        assignedTo
      });
    } else {
      // Add Mode
      onAddTask(trimmedTitle, trimmedDescription, assignedTo);
    }

    closeDialog();
  };

  const isEditMode = !!editingTask;

  return (
    <div className="task-form-wrapper">
      {/* Toggle button — only shown when not in edit mode */}
      {!isEditMode && (
        <button type="button" className="btn-toggle-form" onClick={openDialog}>
          <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          {BUTTON_LABELS.ADD}
        </button>
      )}

      {/* Modal Dialog */}
      <dialog ref={dialogRef} className="task-form-dialog" onClick={handleBackdropClick}>
        <form onSubmit={handleSubmit} className="task-form">
          <h3 className="form-title">{isEditMode ? FORM_LABELS.EDIT_TITLE : FORM_LABELS.CREATE_TITLE}</h3>

          <div className="form-group">
            <label htmlFor="task-title" className="form-label">
              {FORM_LABELS.INPUT_TITLE}
            </label>
            <input
              type="text"
              id="task-title"
              className={`form-input ${errors.title ? 'input-error' : ''}`}
              placeholder={FORM_LABELS.INPUT_TITLE_PLACEHOLDER}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
              }}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="task-desc" className="form-label">
              {FORM_LABELS.INPUT_DESC}
            </label>
            <textarea
              id="task-desc"
              className={`form-input form-textarea ${errors.description ? 'input-error' : ''}`}
              placeholder={FORM_LABELS.INPUT_DESC_PLACEHOLDER}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors((prev) => ({ ...prev, description: '' }));
              }}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          {/* Assigned To Select Field */}
          <div className="form-group">
            <label htmlFor="task-assignee" className="form-label">
              {FORM_LABELS.INPUT_ASSIGNEE}
            </label>
            <select
              id="task-assignee"
              className={`form-input ${errors.assignedTo ? 'input-error' : ''}`}
              value={assignedTo}
              disabled={loading}
              onChange={(e) => {
                setAssignedTo(e.target.value);
                if (errors.assignedTo) setErrors((prev) => ({ ...prev, assignedTo: '' }));
              }}
            >
              <option value="">
                {loading
                  ? FORM_LABELS.SELECT_USER_LOADING
                  : error
                    ? FORM_LABELS.SELECT_USER_FAILED
                    : FORM_LABELS.SELECT_USER}
              </option>
              {users.map((user) => (
                <option key={user.id} value={user.name}>
                  {user.name}
                </option>
              ))}
            </select>
            {errors.assignedTo && <span className="error-message">{errors.assignedTo}</span>}
            {error && (
              <span className="error-message">
                {ERROR_MESSAGES.FAILED_LOAD_USERS} {error}
              </span>
            )}
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={closeDialog}>
              {BUTTON_LABELS.CANCEL}
            </button>
            <button type="submit" className="btn-primary">
              {isEditMode ? BUTTON_LABELS.UPDATE : BUTTON_LABELS.CREATE}
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}

export default withLogger(TaskForm);
