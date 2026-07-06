export const APP_INFO = Object.freeze({
  TITLE: 'Task Board',
  SUBTITLE: 'Manage your daily work'
});

export const LOCAL_STORAGE_KEYS = Object.freeze({
  TASKS: 'tasks',
  THEME: 'theme'
});

export const TASK_STATUS = Object.freeze({
  TODO: 'todo',
  PROGRESS: 'progress',
  DONE: 'done'
});

export const COLUMN_TITLES = Object.freeze({
  TODO: 'To Do',
  PROGRESS: 'In Progress',
  DONE: 'Done'
});

export const BUTTON_LABELS = Object.freeze({
  MOVE_TO_PROGRESS: 'Move to Progress',
  MARK_AS_DONE: 'Mark as Done',
  DELETE: 'Delete',
  ADD: 'Add New Task',
  CREATE: 'Create Task',
  UPDATE: 'Update Task',
  CANCEL: 'Cancel'
});

export const FORM_LABELS = Object.freeze({
  CREATE_TITLE: 'Create New Task',
  EDIT_TITLE: 'Edit Task',
  INPUT_TITLE: 'Task Title',
  INPUT_DESC: 'Task Description',
  INPUT_TITLE_PLACEHOLDER: 'e.g. Implement User Authentication',
  INPUT_DESC_PLACEHOLDER: 'Provide detail on what needs to be accomplished...',
  INPUT_ASSIGNEE: 'Assigned To',
  SELECT_USER: 'Select User',
  SELECT_USER_LOADING: 'Select User (Loading...)',
  SELECT_USER_FAILED: 'Select User (Failed to load)'
});

export const ERROR_MESSAGES = Object.freeze({
  EMPTY_TITLE: 'Task title cannot be empty.',
  EMPTY_DESC: 'Task description cannot be empty.',
  EMPTY_ASSIGNEE: 'Please select an assignee for this task.',
  FAILED_LOAD_USERS: 'Unable to load team members:',
  REGISTRY_CONNECT_ERROR: 'Unable to connect to user registry. Task assignments are currently disabled.',
  API_FETCH_ERROR: 'Failed to fetch user list from network.',
  UNEXPECTED_API_ERROR: 'An unexpected error occurred while fetching users.'
});

export const EMPTY_COLUMN_MESSAGES = Object.freeze({
  TODO: 'No tasks to do! Ready for new work.',
  PROGRESS: 'No tasks in progress. Pick one from To Do!',
  DONE: 'No completed tasks yet. Finish some work!',
  DEFAULT: 'No tasks in this column'
});

export const CARD_LABELS = Object.freeze({
  ASSIGNED_PREFIX: 'Assigned:'
});

export const SPINNER_TEXT = 'Loading users...';

export const THEME_LABELS = Object.freeze({
  LIGHT: 'light',
  DARK: 'dark',
  SWITCH_TO: 'Switch to',
  MODE: 'mode'
});

export const LOGGER_LABELS = Object.freeze({
  DEFAULT_NAME: 'Component',
  MOUNTED: 'mounted',
  UPDATED: 'updated',
  PREFIX: '[Logger]'
});

export const FILTER_LABELS = Object.freeze({
  TITLE: 'Filter by Assignee',
  TRIGGER_TEXT: 'Select User...',
  TRIGGER_TEXT_FILTERED: 'Filtered:',
  SEARCH_PLACEHOLDER: 'Search users...',
  NO_USERS_MATCH: 'No users match',
  NO_USERS_AVAILABLE: 'No users available',
  CLEAR_BUTTON: 'Clear Filter'
});
