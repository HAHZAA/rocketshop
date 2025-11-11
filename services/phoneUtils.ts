
/**
 * Formats a phone number to an international format without a leading '+' or '00'.
 * @param phoneNumber The raw phone number string from user input.
 * @param defaultCountryCode The default country code to prepend for local numbers (e.g., '213' for Algeria).
 * @returns The formatted phone number string (digits only), or null if the number is considered invalid.
 */
export const formatPhoneNumber = (phoneNumber: string, defaultCountryCode: string): string | null => {
    // 1. Strip all non-digit characters.
    const digitsOnly = phoneNumber.replace(/\D/g, '');

    // 2. Basic validation: In Algeria, a mobile number starts with 0 and has 10 digits total.
    // So, after stripping '0', it should be 9 digits. Let's check for a reasonable length.
    if (digitsOnly.length < 9) {
        return null; // Too short to be a valid number.
    }

    // 3. Check if it's already in the correct international format for the default country.
    if (digitsOnly.startsWith(defaultCountryCode)) {
        // Example: "213668388015" is valid.
        return digitsOnly;
    }
    
    // 4. Check for local format (e.g., starts with '0'). This is the most common case.
    if (digitsOnly.startsWith('0')) {
        // Remove leading '0' and prepend country code. E.g., "0668..." -> "213668..."
        const localNumber = digitsOnly.substring(1);
        if (localNumber.length >= 9) { // Check length of the local part.
            return `${defaultCountryCode}${localNumber}`;
        }
    }
    
    // 5. Handle numbers entered without a leading 0 (e.g., "668388015").
    // This is less common but possible. Assume it's a valid local number.
    if (digitsOnly.length === 9) { // Standard length for Algerian mobile number without the '0'.
         return `${defaultCountryCode}${digitsOnly}`;
    }

    // If it doesn't match known patterns, consider it invalid for this application's scope.
    return null; 
};
