import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import './Profile.css';

const Profile = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { user, userProfile, updateProfile } = useAuth();

    const [formData, setFormData] = useState({
        name: '', age: '', gender: '', income: '',
        occupation: '', category: '', state: '', district: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const genderOptions = [
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
        { value: 'Other', label: 'Other' }
    ];

    const categoryOptions = [
        { value: 'General', label: 'General' },
        { value: 'OBC', label: 'OBC' },
        { value: 'SC', label: 'SC' },
        { value: 'ST', label: 'ST' }
    ];

    const stateOptions = [
        { value: 'Andhra Pradesh', label: 'Andhra Pradesh' },
        { value: 'Delhi', label: 'Delhi' },
        { value: 'Gujarat', label: 'Gujarat' },
        { value: 'Karnataka', label: 'Karnataka' },
        { value: 'Kerala', label: 'Kerala' },
        { value: 'Maharashtra', label: 'Maharashtra' },
        { value: 'Tamil Nadu', label: 'Tamil Nadu' },
        { value: 'Telangana', label: 'Telangana' },
        { value: 'Uttar Pradesh', label: 'Uttar Pradesh' },
        { value: 'West Bengal', label: 'West Bengal' }
    ];

    const occupationOptions = [
        { value: 'Student', label: 'Student' },
        { value: 'Farmer', label: 'Farmer' },
        { value: 'Self-employed', label: 'Self-employed' },
        { value: 'Govt Employee', label: 'Government Employee' },
        { value: 'Private Employee', label: 'Private Employee' },
        { value: 'Unemployed', label: 'Unemployed' },
        { value: 'Retired', label: 'Retired' }
    ];

    // Load existing profile data
    useEffect(() => {
        if (userProfile) {
            setFormData({
                name: userProfile.name || user?.displayName || '',
                age: userProfile.age || '',
                gender: userProfile.gender || '',
                income: userProfile.income || '',
                occupation: userProfile.occupation || '',
                category: userProfile.category || '',
                state: userProfile.state || '',
                district: userProfile.district || ''
            });
        } else if (user?.displayName) {
            setFormData(prev => ({ ...prev, name: user.displayName }));
        }
    }, [userProfile, user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
        setSuccess(false);
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.age || formData.age < 1) newErrors.age = 'Valid age required';
        if (!formData.gender) newErrors.gender = 'Gender is required';
        if (!formData.income) newErrors.income = 'Income is required';
        if (!formData.state) newErrors.state = 'State is required';
        if (!formData.category) newErrors.category = 'Category is required';
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setIsSubmitting(true);
        const profileData = {
            name: formData.name,
            age: parseInt(formData.age),
            gender: formData.gender,
            income: parseInt(formData.income),
            occupation: formData.occupation,
            category: formData.category,
            state: formData.state,
            district: formData.district
        };

        const result = await updateProfile(profileData);
        if (result.success) {
            setSuccess(true);
            // Navigate to dashboard after a short delay
            setTimeout(() => {
                navigate('/dashboard');
            }, 500);
        } else {
            setErrors({ form: result.error });
        }
        setIsSubmitting(false);
    };

    return (
        <div className="profile-page">
            <div className="container">
                <div className="profile-card">
                    <div className="profile-header">
                        <div className="profile-avatar-large">
                            {formData.name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase()}
                        </div>
                        <h1>{userProfile ? 'Edit Profile' : 'Complete Your Profile'}</h1>
                        <p>Fill in your details to find schemes you're eligible for</p>
                    </div>

                    {errors.form && (
                        <div className="auth-error" role="alert">{errors.form}</div>
                    )}

                    {success && (
                        <div className="success-message" role="alert">
                            ✓ Profile saved! Redirecting to dashboard...
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="profile-form">
                        <Input name="name" label="Full Name" value={formData.name} onChange={handleChange} error={errors.name} required />

                        <div className="form-row">
                            <Input type="number" name="age" label="Age" value={formData.age} onChange={handleChange} error={errors.age} required />
                            <Input type="select" name="gender" label="Gender" value={formData.gender} onChange={handleChange} options={genderOptions} error={errors.gender} required />
                        </div>

                        <div className="form-row">
                            <Input type="number" name="income" label="Annual Income (₹)" value={formData.income} onChange={handleChange} error={errors.income} required />
                            <Input type="select" name="occupation" label="Occupation" value={formData.occupation} onChange={handleChange} options={occupationOptions} />
                        </div>

                        <div className="form-row">
                            <Input type="select" name="category" label="Category" value={formData.category} onChange={handleChange} options={categoryOptions} error={errors.category} required />
                            <Input type="select" name="state" label="State" value={formData.state} onChange={handleChange} options={stateOptions} error={errors.state} required />
                        </div>

                        <Input name="district" label="District (Optional)" value={formData.district} onChange={handleChange} />

                        <div className="form-actions">
                            <Link to="/dashboard">
                                <Button type="button" variant="outline">Cancel</Button>
                            </Link>
                            <Button type="submit" loading={isSubmitting}>
                                Save & Continue
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
