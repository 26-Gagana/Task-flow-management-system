import React, { useState, useRef } from 'react';
import api from '../services/api';

export default function TaskCard({task, refresh}) {
  const [showModal, setShowModal] = useState(false);
  const startTime = useRef(null);

  const moveTo = async (status) => {
    await api.post(`/tasks/${task.id}/move/`, { status });

    // Record behavior: status change
    await api.post('/behavior/', {
      event_type: 'status_change',
      task: task.id,
      metadata: { to: status }
    });

    refresh();
  };

  const openModal = async () => {
    setShowModal(true);
    startTime.current = Date.now();

    // Record open_task
    await api.post('/behavior/', {
      event_type: 'open_task',
      task: task.id,
      metadata: { page: 'task_modal' }
    });
  };

  const closeModal = async () => {
    setShowModal(false);
    const duration = (Date.now() - startTime.current) / 1000; // seconds

    // Record focus_duration
    await api.post('/behavior/', {
      event_type: 'focus_duration',
      task: task.id,
      duration_seconds: duration,
      metadata: { page: 'task_modal' }
    });

    // Record close_task
    await api.post('/behavior/', {
      event_type: 'close_task',
      task: task.id,
      metadata: { page: 'task_modal' }
    });
  };

  return (
    <>
      {/* Task preview card */}
      <div className="task-card" onClick={openModal}>
        <div className="d-flex justify-content-between">
          <strong>{task.title}</strong>
          <small>{task.priority}</small>
        </div>
        <div className="text-muted small">
          {task.assignee ? task.assignee.username : 'Unassigned'}
        </div>
        <p>{task.description?.slice(0, 100)}</p>
        <div className="d-flex gap-2">
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={(e) => { e.stopPropagation(); moveTo('inprogress'); }}
          >
            Start
          </button>
          <button
            className="btn btn-sm btn-outline-success"
            onClick={(e) => { e.stopPropagation(); moveTo('done'); }}
          >
            Done
          </button>
        </div>
      </div>

      {/* Modal for details */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{task.title}</h5>
                <button type="button" className="btn-close" onClick={closeModal}></button>
              </div>
              <div className="modal-body">
                <p>{task.description}</p>
                <p><strong>Assignee:</strong> {task.assignee ? task.assignee.username : 'Unassigned'}</p>
                <p><strong>Priority:</strong> {task.priority}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
