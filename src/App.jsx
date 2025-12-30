import { useReducer, useEffect, useMemo, useState } from 'react';
import { taskReducer, initialState, ACTION_TYPES } from './reducers/taskReducer';
import { FILTERS, STORAGE_KEY } from './utils/constants';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import ThemeSelector from './components/ThemeSelector';

function App() {
  const [state, dispatch] = useReducer(taskReducer, initialState);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'light';
    } catch (error) {
      return 'light';
    }
  });

  // Appliquer le thème au document HTML
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  }, [theme]);

  // Charger les tâches depuis localStorage au montage
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);
      if (savedTasks) {
        dispatch({
          type: ACTION_TYPES.LOAD_TASKS,
          payload: { tasks: JSON.parse(savedTasks) }
        });
      }
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  }, []);

  // Sauvegarder les tâches dans localStorage à chaque changement
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  }, [state.tasks]);

  // Filtrer les tâches selon le filtre actif
  const filteredTasks = useMemo(() => {
    switch (state.filter) {
      case FILTERS.ACTIVE:
        return state.tasks.filter(task => !task.completed && !task.archived);
      case FILTERS.COMPLETED:
        return state.tasks.filter(task => task.completed && !task.archived);
      case FILTERS.ARCHIVED:
        return state.tasks.filter(task => task.archived);
      case FILTERS.ALL:
      default:
        return state.tasks.filter(task => !task.archived);
    }
  }, [state.tasks, state.filter]);

  // Calculer les compteurs pour chaque filtre
  const taskCounts = useMemo(() => {
    return {
      all: state.tasks.filter(task => !task.archived).length,
      active: state.tasks.filter(task => !task.completed && !task.archived).length,
      completed: state.tasks.filter(task => task.completed && !task.archived).length,
      archived: state.tasks.filter(task => task.archived).length
    };
  }, [state.tasks]);

  const handleAddTask = (text) => {
    dispatch({
      type: ACTION_TYPES.ADD_TASK,
      payload: { text }
    });
  };

  const handleUpdateTask = (id, text) => {
    dispatch({
      type: ACTION_TYPES.UPDATE_TASK,
      payload: { id, text }
    });
  };

  const handleDeleteTask = (id) => {
    dispatch({
      type: ACTION_TYPES.DELETE_TASK,
      payload: { id }
    });
  };

  const handleToggleComplete = (id) => {
    dispatch({
      type: ACTION_TYPES.TOGGLE_COMPLETE,
      payload: { id }
    });
  };

  const handleToggleArchive = (id) => {
    dispatch({
      type: ACTION_TYPES.TOGGLE_ARCHIVE,
      payload: { id }
    });
  };

  const handleSetFilter = (filter) => {
    dispatch({
      type: ACTION_TYPES.SET_FILTER,
      payload: { filter }
    });
  };

  const handleSetEditing = (taskId) => {
    dispatch({
      type: ACTION_TYPES.SET_EDITING,
      payload: { taskId }
    });
  };

  const editingTask = state.editingTaskId
    ? state.tasks.find(task => task.id === state.editingTaskId)
    : null;

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex justify-between items-start mb-8">
          <div className="text-center flex-1">
            <h1 className="text-4xl font-bold text-primary mb-2">
              Gestionnaire de Tâches
            </h1>
            <p className="text-base-content/70">
              Organisez vos tâches efficacement
            </p>
          </div>
          <div className="flex-shrink-0">
            <ThemeSelector currentTheme={theme} onThemeChange={setTheme} />
          </div>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <TaskForm
              onAddTask={handleAddTask}
              onUpdateTask={handleUpdateTask}
              editingTask={editingTask}
              onCancelEdit={() => handleSetEditing(null)}
            />

            <div className="divider"></div>

            <FilterBar
              currentFilter={state.filter}
              onFilterChange={handleSetFilter}
              taskCounts={taskCounts}
            />

            <TaskList
              tasks={filteredTasks}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDeleteTask}
              onEdit={handleSetEditing}
              onToggleArchive={handleToggleArchive}
              currentFilter={state.filter}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
