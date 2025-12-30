import TaskItem from './TaskItem';
import EmptyState from './EmptyState';

function TaskList({ tasks, onToggleComplete, onDelete, onEdit, onToggleArchive, currentFilter }) {
  if (tasks.length === 0) {
    return <EmptyState currentFilter={currentFilter} />;
  }

  return (
    <div className="space-y-3 mt-4">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggleArchive={onToggleArchive}
        />
      ))}
    </div>
  );
}

export default TaskList;
