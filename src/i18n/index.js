import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            nav: {
                home: 'Home',
                schemes: 'All Schemes',
                dashboard: 'Dashboard',
                login: 'Login',
                register: 'Register',
                logout: 'Logout',
                profile: 'Profile'
            },
            home: {
                title: 'Find Government Schemes Made For You',
                subtitle: 'Discover welfare programs you\'re eligible for based on your profile. Simple, fast, and accessible.',
                getStarted: 'Get Started',
                exploreSchemes: 'Explore Schemes',
                stats: {
                    schemes: 'Active Schemes',
                    users: 'Citizens Helped',
                    states: 'States Covered',
                    categories: 'Categories'
                },
                features: {
                    title: 'How It Works',
                    step1: 'Create Your Profile',
                    step1Desc: 'Share your basic details like age, income, and location',
                    step2: 'Get Matched',
                    step2Desc: 'Our smart engine finds schemes you\'re eligible for',
                    step3: 'Apply Easily',
                    step3Desc: 'Access direct links and required documents list'
                }
            },
            auth: {
                login: 'Login to Your Account',
                loginSubtitle: 'Access your personalized scheme recommendations',
                register: 'Create Account',
                registerSubtitle: 'Join thousands of citizens benefiting from government schemes',
                email: 'Email Address',
                password: 'Password',
                confirmPassword: 'Confirm Password',
                forgotPassword: 'Forgot Password?',
                noAccount: 'Don\'t have an account?',
                hasAccount: 'Already have an account?',
                signUp: 'Sign Up',
                signIn: 'Sign In',
                orContinueWith: 'Or continue with',
                google: 'Google'
            },
            profile: {
                title: 'Complete Your Profile',
                subtitle: 'Help us find the best schemes for you',
                name: 'Full Name',
                age: 'Age',
                gender: 'Gender',
                income: 'Annual Income (₹)',
                occupation: 'Occupation',
                category: 'Category',
                state: 'State',
                district: 'District',
                save: 'Save Profile',
                update: 'Update Profile'
            },
            dashboard: {
                welcome: 'Welcome back',
                eligible: 'Eligible Schemes',
                eligibleDesc: 'Based on your profile',
                recommended: 'Recommended For You',
                recommendedDesc: 'AI-powered suggestions',
                trending: 'Trending Schemes',
                trendingDesc: 'Popular among citizens',
                viewAll: 'View All',
                noProfile: 'Complete your profile to see eligible schemes',
                completeProfile: 'Complete Profile'
            },
            scheme: {
                benefits: 'Benefits',
                eligibility: 'Eligibility Criteria',
                documents: 'Required Documents',
                howToApply: 'How to Apply',
                officialLink: 'Visit Official Website',
                share: 'Share',
                save: 'Save Scheme',
                saved: 'Saved',
                matchScore: 'Match Score'
            },
            search: {
                title: 'Search Schemes',
                placeholder: 'Search by scheme name or keywords...',
                filters: 'Filters',
                category: 'Category',
                state: 'State',
                gender: 'Gender',
                ageGroup: 'Age Group',
                incomeGroup: 'Income Range',
                clearFilters: 'Clear Filters',
                results: 'Results',
                noResults: 'No schemes found matching your criteria'
            },
            footer: {
                tagline: 'Connecting citizens with government welfare schemes they deserve.',
                quickLinks: 'Quick Links',
                categories: 'Categories',
                support: 'Support',
                legal: 'Legal',
                rights: 'All rights reserved.'
            },
            common: {
                loading: 'Loading...',
                error: 'Something went wrong',
                retry: 'Try Again',
                back: 'Go Back',
                next: 'Next',
                submit: 'Submit',
                cancel: 'Cancel',
                all: 'All',
                male: 'Male',
                female: 'Female',
                other: 'Other'
            }
        }
    },
    hi: {
        translation: {
            nav: {
                home: 'होम',
                schemes: 'सभी योजनाएं',
                dashboard: 'डैशबोर्ड',
                login: 'लॉगिन',
                register: 'पंजीकरण',
                logout: 'लॉगआउट',
                profile: 'प्रोफ़ाइल'
            },
            home: {
                title: 'आपके लिए बनी सरकारी योजनाएं खोजें',
                subtitle: 'अपनी प्रोफ़ाइल के आधार पर कल्याणकारी कार्यक्रम खोजें। सरल, तेज़ और सुलभ।',
                getStarted: 'शुरू करें',
                exploreSchemes: 'योजनाएं देखें'
            },
            auth: {
                login: 'अपने खाते में लॉगिन करें',
                register: 'खाता बनाएं',
                email: 'ईमेल पता',
                password: 'पासवर्ड',
                forgotPassword: 'पासवर्ड भूल गए?'
            },
            common: {
                loading: 'लोड हो रहा है...',
                error: 'कुछ गलत हो गया',
                male: 'पुरुष',
                female: 'महिला',
                other: 'अन्य'
            }
        }
    },
    ta: {
        translation: {
            nav: {
                home: 'முகப்பு',
                schemes: 'அனைத்து திட்டங்கள்',
                dashboard: 'டாஷ்போர்டு',
                login: 'உள்நுழை',
                register: 'பதிவு செய்'
            }
        }
    },
    te: {
        translation: {
            nav: {
                home: 'హోమ్',
                schemes: 'అన్ని పథకాలు',
                dashboard: 'డాష్‌బోర్డ్',
                login: 'లాగిన్',
                register: 'నమోదు'
            }
        }
    },
    ml: {
        translation: {
            nav: {
                home: 'ഹോം',
                schemes: 'എല്ലാ പദ്ധതികളും',
                dashboard: 'ഡാഷ്ബോർഡ്',
                login: 'ലോഗിൻ',
                register: 'രജിസ്റ്റർ'
            }
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'en',
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
