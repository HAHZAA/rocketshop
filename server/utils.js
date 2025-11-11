/**
 * Safely parses a value that might be a JSON string.
 * - If it's already an object/array, it's returned as is.
 * - If it's a string, it tries to parse it.
 * - If it's null/undefined or parsing fails, it returns a default value.
 * @param {any} value The value to parse.
 * @param {any} defaultValue The default value to return on failure (e.g., [], {}, null).
 * @returns {any} The parsed object/array or the default value.
 */
export const safeJsonParse = (value, defaultValue) => {
    if (typeof value === 'object' && value !== null) {
        return value; // Already parsed
    }
    if (typeof value === 'string') {
        try {
            return JSON.parse(value);
        } catch (e) {
            return defaultValue; // Parsing failed
        }
    }
    return defaultValue; // Not a string or object
};
