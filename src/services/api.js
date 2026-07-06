// API helper for fetching user data from the mock backend used by the task form.
import { ERROR_MESSAGES } from '../constants/appConstants';

const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Fetches users from the JSONPlaceholder mock API.
 * Throws an error if the response is not OK or if there is a network error.
 */
export async function fetchUsers() {
  try {
    const response = await fetch(USERS_API_URL);
    if (!response.ok) {
      throw new Error(`Server returned status code ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API service error fetching users:', error);
    throw new Error(error.message || ERROR_MESSAGES.API_FETCH_ERROR, { cause: error });
  }
}
