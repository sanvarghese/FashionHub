// utils/dateUtils.js
export const formatFirestoreDate = (dateValue) => {
    if (!dateValue) return 'Not provided';

    if (typeof dateValue.toDate === 'function') {
        // It's a Firestore Timestamp
        return dateValue.toDate().toLocaleDateString();
    }

    if (typeof dateValue === 'string' || dateValue instanceof Date) {
        // It's already a string or Date object
        return new Date(dateValue).toLocaleDateString();
    }

    return 'Invalid date';
};