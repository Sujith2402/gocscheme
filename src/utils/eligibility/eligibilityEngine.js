/**
 * Eligibility Engine - Rule-based matching for government schemes
 */

/**
 * Check if a user profile is eligible for a specific scheme
 * @param {Object} profile - User profile with demographic data
 * @param {Object} scheme - Scheme with eligibility criteria
 * @returns {boolean} - Whether user is eligible
 */
export const checkEligibility = (profile, scheme) => {
    if (!profile || !scheme) return false;

    // Check age eligibility
    if (scheme.ageRange) {
        const { min = 0, max = 150 } = scheme.ageRange;
        if (profile.age < min || profile.age > max) {
            return false;
        }
    }

    // Check income eligibility
    if (scheme.incomeRange) {
        const { min = 0, max = Infinity } = scheme.incomeRange;
        if (profile.income < min || profile.income > max) {
            return false;
        }
    }

    // Check gender eligibility
    if (scheme.targetGenders && scheme.targetGenders.length > 0) {
        if (!scheme.targetGenders.includes('All') && !scheme.targetGenders.includes(profile.gender)) {
            return false;
        }
    }

    // Check category eligibility (SC/ST/OBC/General)
    if (scheme.targetCategories && scheme.targetCategories.length > 0) {
        if (!scheme.targetCategories.includes('All') && !scheme.targetCategories.includes(profile.category)) {
            return false;
        }
    }

    // Check state eligibility
    if (scheme.targetStates && scheme.targetStates.length > 0) {
        if (!scheme.targetStates.includes('All') && !scheme.targetStates.includes(profile.state)) {
            return false;
        }
    }

    // Check occupation eligibility
    if (scheme.targetOccupations && scheme.targetOccupations.length > 0) {
        if (!scheme.targetOccupations.includes('All') && !scheme.targetOccupations.includes(profile.occupation)) {
            return false;
        }
    }

    return true;
};

/**
 * Calculate eligibility score for a user-scheme match
 * Higher score = better match
 * @param {Object} profile - User profile
 * @param {Object} scheme - Scheme data
 * @returns {number} - Score between 0 and 100
 */
export const calculateEligibilityScore = (profile, scheme) => {
    if (!checkEligibility(profile, scheme)) return 0;

    let score = 50; // Base score for being eligible
    let bonusPoints = 0;
    let maxBonus = 50;

    // Bonus for category-specific schemes
    if (scheme.targetCategories?.includes(profile.category) &&
        !scheme.targetCategories?.includes('All')) {
        bonusPoints += 15;
    }

    // Bonus for state-specific schemes
    if (scheme.targetStates?.includes(profile.state) &&
        !scheme.targetStates?.includes('All')) {
        bonusPoints += 15;
    }

    // Bonus for gender-specific schemes
    if (scheme.targetGenders?.includes(profile.gender) &&
        !scheme.targetGenders?.includes('All')) {
        bonusPoints += 10;
    }

    // Bonus for occupation-specific schemes
    if (scheme.targetOccupations?.includes(profile.occupation)) {
        bonusPoints += 10;
    }

    // Bonus based on income proximity (prefer schemes for users near the income threshold)
    if (scheme.incomeRange?.max) {
        const incomeRatio = profile.income / scheme.incomeRange.max;
        if (incomeRatio >= 0.5 && incomeRatio <= 1) {
            bonusPoints += 10 * (1 - incomeRatio);
        }
    }

    // Popularity bonus (views)
    if (scheme.views > 1000) {
        bonusPoints += 5;
    } else if (scheme.views > 500) {
        bonusPoints += 3;
    }

    return Math.min(100, score + Math.min(maxBonus, bonusPoints));
};

/**
 * Get recommended schemes sorted by relevance score
 * @param {Object} profile - User profile
 * @param {Array} schemes - All available schemes
 * @param {number} limit - Maximum number of recommendations
 * @returns {Array} - Sorted array of scheme recommendations
 */
export const getRecommendedSchemes = (profile, schemes, limit = 10) => {
    if (!profile || !schemes || schemes.length === 0) return [];

    const scoredSchemes = schemes
        .map(scheme => ({
            ...scheme,
            score: calculateEligibilityScore(profile, scheme)
        }))
        .filter(scheme => scheme.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);

    return scoredSchemes;
};

/**
 * Get eligibility breakdown for a user-scheme pair
 * Useful for showing why a scheme matched or didn't match
 * @param {Object} profile - User profile
 * @param {Object} scheme - Scheme data
 * @returns {Object} - Detailed breakdown of eligibility criteria
 */
export const getEligibilityBreakdown = (profile, scheme) => {
    const breakdown = {
        eligible: true,
        criteria: []
    };

    // Age check
    if (scheme.ageRange) {
        const { min = 0, max = 150 } = scheme.ageRange;
        const meetsAge = profile.age >= min && profile.age <= max;
        breakdown.criteria.push({
            type: 'age',
            label: `Age ${min}-${max} years`,
            met: meetsAge,
            userValue: `${profile.age} years`
        });
        if (!meetsAge) breakdown.eligible = false;
    }

    // Income check
    if (scheme.incomeRange) {
        const { min = 0, max = Infinity } = scheme.incomeRange;
        const meetsIncome = profile.income >= min && profile.income <= max;
        breakdown.criteria.push({
            type: 'income',
            label: max === Infinity ? `Income ≥ ₹${min.toLocaleString()}` : `Income ₹${min.toLocaleString()} - ₹${max.toLocaleString()}`,
            met: meetsIncome,
            userValue: `₹${profile.income.toLocaleString()}`
        });
        if (!meetsIncome) breakdown.eligible = false;
    }

    // Gender check
    if (scheme.targetGenders?.length > 0 && !scheme.targetGenders.includes('All')) {
        const meetsGender = scheme.targetGenders.includes(profile.gender);
        breakdown.criteria.push({
            type: 'gender',
            label: `Gender: ${scheme.targetGenders.join(', ')}`,
            met: meetsGender,
            userValue: profile.gender
        });
        if (!meetsGender) breakdown.eligible = false;
    }

    // Category check
    if (scheme.targetCategories?.length > 0 && !scheme.targetCategories.includes('All')) {
        const meetsCategory = scheme.targetCategories.includes(profile.category);
        breakdown.criteria.push({
            type: 'category',
            label: `Category: ${scheme.targetCategories.join(', ')}`,
            met: meetsCategory,
            userValue: profile.category
        });
        if (!meetsCategory) breakdown.eligible = false;
    }

    // State check
    if (scheme.targetStates?.length > 0 && !scheme.targetStates.includes('All')) {
        const meetsState = scheme.targetStates.includes(profile.state);
        breakdown.criteria.push({
            type: 'state',
            label: `State: ${scheme.targetStates.join(', ')}`,
            met: meetsState,
            userValue: profile.state
        });
        if (!meetsState) breakdown.eligible = false;
    }

    return breakdown;
};

export default {
    checkEligibility,
    calculateEligibilityScore,
    getRecommendedSchemes,
    getEligibilityBreakdown
};
