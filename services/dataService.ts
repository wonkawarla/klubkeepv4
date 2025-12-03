import { MOCK_EVENTS, MOCK_INVOICES, MOCK_EXPENSES, MOCK_NOTIFICATIONS, CURRENT_USER } from '../constants';
import { Event, Invoice, Expense, Notification, User } from '../types';

// Simulate network latency
const NETWORK_DELAY = 800;

export const dataService = {
  /**
   * Fetch the current authenticated user's profile.
   * In a real app, this would use the auth token.
   */
  getUserProfile: async (): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, NETWORK_DELAY));
    return CURRENT_USER;
  },

  /**
   * Fetch events relevant to the user.
   * Filtering by context usually happens on the backend, 
   * but here we return all and let the frontend filter for the demo.
   */
  getEvents: async (): Promise<Event[]> => {
    await new Promise(resolve => setTimeout(resolve, NETWORK_DELAY));
    return MOCK_EVENTS;
  },

  /**
   * Fetch notifications for the user.
   */
  getNotifications: async (): Promise<Notification[]> => {
    await new Promise(resolve => setTimeout(resolve, NETWORK_DELAY));
    return MOCK_NOTIFICATIONS;
  },

  /**
   * Fetch outstanding invoices.
   */
  getInvoices: async (): Promise<Invoice[]> => {
    await new Promise(resolve => setTimeout(resolve, NETWORK_DELAY));
    return MOCK_INVOICES;
  },

  /**
   * Fetch expense history.
   */
  getExpenses: async (): Promise<Expense[]> => {
    await new Promise(resolve => setTimeout(resolve, NETWORK_DELAY));
    return MOCK_EXPENSES;
  }
};
