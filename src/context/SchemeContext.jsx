import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
    collection,
    getDocs,
    doc,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    limit,
    increment
} from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from './AuthContext';
import { checkEligibility, getRecommendedSchemes } from '../utils/eligibility/eligibilityEngine';

const SchemeContext = createContext(null);

export const useSchemes = () => {
    const context = useContext(SchemeContext);
    if (!context) {
        throw new Error('useSchemes must be used within a SchemeProvider');
    }
    return context;
};

export const SchemeProvider = ({ children }) => {
    const { userProfile } = useAuth();
    const [schemes, setSchemes] = useState([]);
    const [eligibleSchemes, setEligibleSchemes] = useState([]);
    const [recommendedSchemes, setRecommendedSchemes] = useState([]);
    const [trendingSchemes, setTrendingSchemes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch all active schemes
    const fetchSchemes = useCallback(async () => {
        try {
            setLoading(true);
            const schemesQuery = query(
                collection(db, 'schemes'),
                where('status', '==', 'active')
            );
            const snapshot = await getDocs(schemesQuery);
            const schemesData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })).sort((a, b) => {
                // Client-side sort by createdAt (desc)
                const dateA = new Date(a.createdAt || 0);
                const dateB = new Date(b.createdAt || 0);
                return dateB - dateA;
            });
            setSchemes(schemesData);

            // Get trending schemes (most viewed)
            const trending = [...schemesData]
                .sort((a, b) => (b.views || 0) - (a.views || 0))
                .slice(0, 6);
            setTrendingSchemes(trending);

            setError(null);
        } catch (err) {
            console.error('Error fetching schemes:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    // Calculate eligible and recommended schemes when profile or schemes change
    useEffect(() => {
        if (userProfile && schemes.length > 0) {
            const eligible = schemes.filter(scheme => checkEligibility(userProfile, scheme));
            setEligibleSchemes(eligible);

            const recommended = getRecommendedSchemes(userProfile, schemes, 8);
            setRecommendedSchemes(recommended);
        } else {
            setEligibleSchemes([]);
            setRecommendedSchemes([]);
        }
    }, [userProfile, schemes]);

    // Initial fetch
    useEffect(() => {
        fetchSchemes();
    }, [fetchSchemes]);

    // Get single scheme by ID
    const getSchemeById = async (schemeId) => {
        try {
            const schemeDoc = await getDoc(doc(db, 'schemes', schemeId));
            if (schemeDoc.exists()) {
                // Increment view count
                await updateDoc(doc(db, 'schemes', schemeId), {
                    views: increment(1)
                });
                return { id: schemeDoc.id, ...schemeDoc.data() };
            }
            return null;
        } catch (err) {
            console.error('Error fetching scheme:', err);
            return null;
        }
    };

    // Search schemes with filters
    const searchSchemes = useCallback(async (filters) => {
        try {
            let filteredSchemes = [...schemes];

            if (filters.category) {
                filteredSchemes = filteredSchemes.filter(s => s.category === filters.category);
            }
            if (filters.state) {
                filteredSchemes = filteredSchemes.filter(s =>
                    s.targetStates?.includes('All') || s.targetStates?.includes(filters.state)
                );
            }
            if (filters.gender) {
                filteredSchemes = filteredSchemes.filter(s =>
                    s.targetGenders?.includes('All') || s.targetGenders?.includes(filters.gender)
                );
            }
            if (filters.ageGroup) {
                const [minAge, maxAge] = filters.ageGroup.split('-').map(Number);
                filteredSchemes = filteredSchemes.filter(s => {
                    const schemeMin = s.ageRange?.min || 0;
                    const schemeMax = s.ageRange?.max || 150;
                    return schemeMin <= maxAge && schemeMax >= minAge;
                });
            }
            if (filters.incomeGroup) {
                const [minIncome, maxIncome] = filters.incomeGroup.split('-').map(Number);
                filteredSchemes = filteredSchemes.filter(s => {
                    const schemeMax = s.incomeRange?.max || Infinity;
                    return schemeMax >= minIncome;
                });
            }
            if (filters.search) {
                const searchLower = filters.search.toLowerCase();
                filteredSchemes = filteredSchemes.filter(s =>
                    s.name?.toLowerCase().includes(searchLower) ||
                    s.description?.toLowerCase().includes(searchLower)
                );
            }

            return filteredSchemes;
        } catch (err) {
            console.error('Error searching schemes:', err);
            return [];
        }
    }, [schemes]);

    // Admin: Add new scheme
    const addScheme = async (schemeData) => {
        try {
            const docRef = await addDoc(collection(db, 'schemes'), {
                ...schemeData,
                status: 'active',
                views: 0,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });
            await fetchSchemes();
            return { success: true, id: docRef.id };
        } catch (err) {
            console.error('Error adding scheme:', err);
            return { success: false, error: err.message };
        }
    };

    // Admin: Update scheme
    const updateScheme = async (schemeId, schemeData) => {
        try {
            await updateDoc(doc(db, 'schemes', schemeId), {
                ...schemeData,
                updatedAt: new Date().toISOString()
            });
            await fetchSchemes();
            return { success: true };
        } catch (err) {
            console.error('Error updating scheme:', err);
            return { success: false, error: err.message };
        }
    };

    // Admin: Delete scheme
    const deleteScheme = async (schemeId) => {
        try {
            await deleteDoc(doc(db, 'schemes', schemeId));
            await fetchSchemes();
            return { success: true };
        } catch (err) {
            console.error('Error deleting scheme:', err);
            return { success: false, error: err.message };
        }
    };

    // Get all schemes for admin (including inactive)
    const getAllSchemesAdmin = async () => {
        try {
            const snapshot = await getDocs(collection(db, 'schemes'));
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
        } catch (err) {
            console.error('Error fetching all schemes:', err);
            return [];
        }
    };

    const value = {
        schemes,
        eligibleSchemes,
        recommendedSchemes,
        trendingSchemes,
        loading,
        error,
        fetchSchemes,
        getSchemeById,
        searchSchemes,
        addScheme,
        updateScheme,
        deleteScheme,
        getAllSchemesAdmin
    };

    return (
        <SchemeContext.Provider value={value}>
            {children}
        </SchemeContext.Provider>
    );
};

export default SchemeContext;
