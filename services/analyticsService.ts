
const SESSION_STORAGE_KEY = 'rocketshop_analytics_session_id';

// The initializeAnalyticsService and its related singleton pattern are being removed
// as they are the source of the race condition error.
// The logic has been moved into the DataContext where dependencies are managed correctly.

export const getSessionId = (): string | null => {
    return sessionStorage.getItem(SESSION_STORAGE_KEY);
};
