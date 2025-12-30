import { FILTERS } from '../utils/constants';

export const ACTION_TYPES = {
  ADD_TASK: 'ADD_TASK',
  UPDATE_TASK: 'UPDATE_TASK',
  DELETE_TASK: 'DELETE_TASK',
  TOGGLE_COMPLETE: 'TOGGLE_COMPLETE',
  TOGGLE_ARCHIVE: 'TOGGLE_ARCHIVE',
  SET_FILTER: 'SET_FILTER',
  SET_EDITING: 'SET_EDITING',
  LOAD_TASKS: 'LOAD_TASKS'
};

export const initialState = {
  tasks: [],
  filter: FILTERS.ALL,
  editingTaskId: null
};

export function taskReducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.ADD_TASK: {
      const newTask = {
        id: crypto.randomUUID(),
        text: action.payload.text,
        completed: false,
        archived: false,
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      return {
        ...state,
        tasks: [...state.tasks, newTask]
      };
    }

    case ACTION_TYPES.UPDATE_TASK: {
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? {
                ...task,
                text: action.payload.text,
                updatedAt: Date.now()
              }
            : task
        ),
        editingTaskId: null
      };
    }

    case ACTION_TYPES.DELETE_TASK: {
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload.id)
      };
    }

    case ACTION_TYPES.TOGGLE_COMPLETE: {
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? {
                ...task,
                completed: !task.completed,
                updatedAt: Date.now()
              }
            : task
        )
      };
    }

    case ACTION_TYPES.TOGGLE_ARCHIVE: {
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? {
                ...task,
                archived: !task.archived,
                updatedAt: Date.now()
              }
            : task
        )
      };
    }

    case ACTION_TYPES.SET_FILTER: {
      return {
        ...state,
        filter: action.payload.filter
      };
    }

    case ACTION_TYPES.SET_EDITING: {
      return {
        ...state,
        editingTaskId: action.payload.taskId
      };
    }

    case ACTION_TYPES.LOAD_TASKS: {
      return {
        ...state,
        tasks: action.payload.tasks || []
      };
    }

    default:
      return state;
  }
}
