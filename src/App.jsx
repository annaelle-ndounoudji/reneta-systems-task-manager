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
    <div className="min-h-screen bg-gradient-to-br from-base-200 via-base-300 to-base-200 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-3">
                {/* Logo Reneta Systems */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  <div className="relative bg-gradient-to-br from-primary to-secondary p-4 rounded-2xl shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-12 h-12">
                      {/* Cercle extérieur */}
                      <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="3" opacity="0.3"/>

                      {/* Letter R */}
                      <path d="M 30 30 L 30 70 M 30 30 L 45 30 Q 55 30 55 40 Q 55 50 45 50 L 30 50 M 45 50 L 55 70"
                            stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>

                      {/* Letter S stylisé */}
                      <path d="M 75 35 Q 70 30 65 30 Q 60 30 60 35 Q 60 40 65 42 L 70 44 Q 75 46 75 51 Q 75 56 70 56 Q 65 56 60 51"
                            stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>

                      {/* Accent tech - points connectés */}
                      <circle cx="50" cy="50" r="3" fill="white" opacity="0.8"/>
                      <circle cx="70" cy="43" r="2" fill="white" opacity="0.6"/>
                      <line x1="50" y1="50" x2="70" y2="43" stroke="white" strokeWidth="1" opacity="0.4"/>
                    </svg>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline gap-3">
                    <h1 className="text-5xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      Reneta Systems
                    </h1>
                  </div>
                  <h2 className="text-3xl font-bold text-base-content/80 mt-1">
                    Gestionnaire de Tâches
                  </h2>
                  <p className="text-base-content/60 text-lg mt-1">
                    Organisez vos tâches efficacement et atteignez vos objectifs
                  </p>
                </div>
              </div>
            </div>
            <div className="flex-shrink-0">
              <ThemeSelector currentTheme={theme} onThemeChange={setTheme} />
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="stat bg-base-100 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="stat-figure text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
              </div>
              <div className="stat-title text-base-content/60">Toutes</div>
              <div className="stat-value text-primary text-3xl">{taskCounts.all}</div>
            </div>

            <div className="stat bg-base-100 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="stat-figure text-info">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </div>
              <div className="stat-title text-base-content/60">Actives</div>
              <div className="stat-value text-info text-3xl">{taskCounts.active}</div>
            </div>

            <div className="stat bg-base-100 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="stat-figure text-success">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </div>
              <div className="stat-title text-base-content/60">Complétées</div>
              <div className="stat-value text-success text-3xl">{taskCounts.completed}</div>
            </div>

            <div className="stat bg-base-100 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="stat-figure text-warning">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0-3-3m3 3 3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                </svg>
              </div>
              <div className="stat-title text-base-content/60">Archivées</div>
              <div className="stat-value text-warning text-3xl">{taskCounts.archived}</div>
            </div>
          </div>
        </div>

        {/* Main Card */}
        <div className="card bg-base-100 shadow-2xl hover:shadow-3xl transition-all duration-300 border border-base-300">
          <div className="card-body p-8">
            <TaskForm
              onAddTask={handleAddTask}
              onUpdateTask={handleUpdateTask}
              editingTask={editingTask}
              onCancelEdit={() => handleSetEditing(null)}
            />

            <div className="divider my-6"></div>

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
