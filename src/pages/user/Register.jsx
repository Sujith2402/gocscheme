import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import './Auth.css';

const Register = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { register, loginWithGoogle } = useAuth();

    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        email: '', password: '', confirmPassword: '',
        name: '', age: '', gender: '', income: '',
        occupation: '', category: '', state: '', district: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const genderOptions = [
        { value: 'Male', label: t('common.male') },
        { value: 'Female', label: t('common.female') },
        { value: 'Other', label: t('common.other') }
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

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const validateStep1 = () => {
        const newErrors = {};
        if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Valid email required';
        }
        if (!formData.password || formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        return newErrors;
    };

    const validateStep2 = () => {
        const newErrors = {};
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.age || formData.age < 1) newErrors.age = 'Valid age required';
        if (!formData.gender) newErrors.gender = 'Gender is required';
        if (!formData.income) newErrors.income = 'Income is required';
        if (!formData.state) newErrors.state = 'State is required';
        if (!formData.category) newErrors.category = 'Category is required';
        return newErrors;
    };

    const handleNextStep = () => {
        const newErrors = validateStep1();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        setStep(2);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validateStep2();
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

        const result = await register(formData.email, formData.password, profileData);
        if (result.success) {
            navigate('/dashboard');
        } else {
            setErrors({ form: result.error });
            setStep(1);
        }
        setIsSubmitting(false);
    };

    const handleGoogleLogin = async () => {
        setIsSubmitting(true);
        const result = await loginWithGoogle();
        if (result.success) {
            navigate(result.isNewUser ? '/profile' : '/dashboard');
        } else {
            setErrors({ form: result.error });
        }
        setIsSubmitting(false);
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <h1>{t('auth.register')}</h1>
                        <p>{t('auth.registerSubtitle')}</p>
                        <div className="step-indicator">
                            <span className={`step ${step >= 1 ? 'active' : ''}`}>1</span>
                            <span className="step-line"></span>
                            <span className={`step ${step >= 2 ? 'active' : ''}`}>2</span>
                        </div>
                    </div>

                    {errors.form && (
                        <div className="auth-error" role="alert">{errors.form}</div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        {step === 1 ? (
                            <>
                                <Input type="email" name="email" label={t('auth.email')} value={formData.email} onChange={handleChange} error={errors.email} required />
                                <Input type="password" name="password" label={t('auth.password')} value={formData.password} onChange={handleChange} error={errors.password} required />
                                <Input type="password" name="confirmPassword" label={t('auth.confirmPassword')} value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} required />
                                <Button type="button" fullWidth onClick={handleNextStep}>{t('common.next')}</Button>
                            </>
                        ) : (
                            <>
                                <Input name="name" label={t('profile.name')} value={formData.name} onChange={handleChange} error={errors.name} required />
                                <div className="form-row">
                                    <Input type="number" name="age" label={t('profile.age')} value={formData.age} onChange={handleChange} error={errors.age} required />
                                    <Input type="select" name="gender" label={t('profile.gender')} value={formData.gender} onChange={handleChange} options={genderOptions} error={errors.gender} required />
                                </div>
                                <div className="form-row">
                                    <Input type="number" name="income" label={t('profile.income')} value={formData.income} onChange={handleChange} error={errors.income} required />
                                    <Input type="select" name="occupation" label={t('profile.occupation')} value={formData.occupation} onChange={handleChange} options={occupationOptions} />
                                </div>
                                <div className="form-row">
                                    <Input type="select" name="category" label={t('profile.category')} value={formData.category} onChange={handleChange} options={categoryOptions} error={errors.category} required />
                                    <Input type="select" name="state" label={t('profile.state')} value={formData.state} onChange={handleChange} options={stateOptions} error={errors.state} required />
                                </div>
                                <div className="button-row">
                                    <Button type="button" variant="outline" onClick={() => setStep(1)}>{t('common.back')}</Button>
                                    <Button type="submit" loading={isSubmitting}>{t('common.submit')}</Button>
                                </div>
                            </>
                        )}
                    </form>

                    {step === 1 && (
                        <>
                            <div className="auth-divider"><span>{t('auth.orContinueWith')}</span></div>
                            <button type="button" className="google-btn" onClick={handleGoogleLogin} disabled={isSubmitting}>
                                <svg width="20" height="20" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                                {t('auth.google')}
                            </button>
                        </>
                    )}

                    <p className="auth-footer">
                        {t('auth.hasAccount')} <Link to="/login">{t('auth.signIn')}</Link>
                    </p>
                </div>
            </div>

            <div className="auth-visual">
                <div className="auth-visual-content">
                    <h2>Join GovScheme Mapper</h2>
                    <p>Create your profile and discover hundreds of government welfare schemes tailored for you.</p>
                </div>
            </div>
        </div>
    );
};

export default Register;
