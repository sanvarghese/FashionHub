import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
// import { formatFirestoreDate } from '../../utils/dateUtils';
import '../../styles/Profile.css';
import { formatFirestoreDate } from '../../utils/formatFirestoreDate';

export default function Profile() {
    const { currentUser, logout } = useAuth();
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserData = async () => {
            if (currentUser) {
                try {
                    const docRef = doc(db, 'users', currentUser.uid);
                    const docSnap = await getDoc(docRef);

                    if (docSnap.exists()) {
                        const data = docSnap.data();

                        // Convert Firestore Timestamp to readable date string
                        if (data.dob && typeof data.dob.toDate === 'function') {
                            data.dob = data.dob.toDate().toLocaleDateString();
                        }

                        setUserData(data);
                    } else {
                        console.log('No such document!');
                    }
                } catch (error) {
                    console.error('Error fetching user data:', error);
                } finally {
                    setLoading(false);
                }
            }
        };

        fetchUserData();
    }, [currentUser]);

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error('Failed to log out', error);
        }
    };

    if (loading) return <div className="loading">Loading profile...</div>;

    return (
        <div className="profile-container">
            <h2>Your Profile</h2>
            <div className="profile-details">
                <div className="profile-field">
                    <label>Name:</label>
                    <span>{userData?.fullName || 'Not provided'}</span>
                </div>
                <div className="profile-field">
                    <label>Email:</label>
                    <span>{currentUser.email}</span>
                </div>
                <div className="profile-field">
                    <label>Mobile:</label>
                    <span>{userData?.mobile || 'Not provided'}</span>
                </div>
                <div className="profile-field">
                    <label>Date of Birth:</label>
                    {/* <span>{userData?.dob || 'Not provided'}</span> */}
                    <span>{formatFirestoreDate(userData?.dob)}</span>
                </div>
                <button onClick={handleLogout} className="logout-btn">
                    Logout
                </button>
            </div>
        </div>
    );
}