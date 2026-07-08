import { createContext, useContext, useState, useEffect } from 'react';
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    GoogleAuthProvider,
    signInWithPopup,
    sendPasswordResetEmail
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [userProfile, setUserProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch user profile from Firestore
    const fetchUserProfile = async (uid) => {
        try {
            const profileDoc = await getDoc(doc(db, 'userProfiles', uid));
            if (profileDoc.exists()) {
                setUserProfile(profileDoc.data());
            }
        } catch (err) {
            console.error('Error fetching profile:', err);
        }
    };

    // Listen for auth state changes
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                await fetchUserProfile(currentUser.uid);
            } else {
                setUserProfile(null);
            }
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    // Register new user
    const register = async (email, password, profileData) => {
        try {
            setError(null);
            const { user: newUser } = await createUserWithEmailAndPassword(auth, email, password);

            // Create user document
            await setDoc(doc(db, 'users', newUser.uid), {
                email,
                role: 'user',
                createdAt: new Date().toISOString()
            });

            // Create profile document
            await setDoc(doc(db, 'userProfiles', newUser.uid), {
                ...profileData,
                uid: newUser.uid,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });

            await fetchUserProfile(newUser.uid);
            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        }
    };

    // Login with email/password
    const login = async (email, password) => {
        try {
            setError(null);
            const result = await signInWithEmailAndPassword(auth, email, password);
            // Wait for user profile to be fetched
            await fetchUserProfile(result.user.uid);
            return { success: true, user: result.user };
        } catch (err) {
            setError(err.message);
            // Return user-friendly error messages
            let errorMsg = err.message;
            if (err.code === 'auth/invalid-credential') {
                errorMsg = 'Invalid email or password';
            } else if (err.code === 'auth/user-not-found') {
                errorMsg = 'No account found with this email';
            } else if (err.code === 'auth/wrong-password') {
                errorMsg = 'Incorrect password';
            }
            return { success: false, error: errorMsg };
        }
    };


    // Login with Google
    const loginWithGoogle = async () => {
        try {
            setError(null);
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);

            // Check if user document exists, if not create it
            const userDoc = await getDoc(doc(db, 'users', result.user.uid));
            if (!userDoc.exists()) {
                await setDoc(doc(db, 'users', result.user.uid), {
                    email: result.user.email,
                    role: 'user',
                    createdAt: new Date().toISOString()
                });
            }

            return { success: true, isNewUser: !userDoc.exists() };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        }
    };

    // Logout
    const logout = async () => {
        try {
            await signOut(auth);
            setUserProfile(null);
            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        }
    };

    // Reset password
    const resetPassword = async (email) => {
        try {
            setError(null);
            await sendPasswordResetEmail(auth, email);
            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        }
    };

    // Update user profile
    const updateProfile = async (profileData) => {
        if (!user) return { success: false, error: 'Not authenticated' };

        console.log("Updating profile for UID:", user.uid); // Debug log

        try {
            await setDoc(doc(db, 'userProfiles', user.uid), {
                ...profileData,
                uid: user.uid,
                updatedAt: new Date().toISOString()
            }, { merge: true });

            setUserProfile(prev => ({ ...prev, ...profileData }));
            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        }
    };

    // Check if user is admin
    const isAdmin = async () => {
        if (!user) return false;
        try {
            const userDoc = await getDoc(doc(db, 'users', user.uid));
            return userDoc.exists() && userDoc.data()?.role === 'admin';
        } catch {
            return false;
        }
    };

    const value = {
        user,
        userProfile,
        loading,
        error,
        register,
        login,
        loginWithGoogle,
        logout,
        resetPassword,
        updateProfile,
        isAdmin,
        refreshProfile: () => user && fetchUserProfile(user.uid)
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
