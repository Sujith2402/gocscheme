import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSchemes } from '../../context/SchemeContext';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import './SchemeSearch.css';

const SchemeSearch = () => {
    const { t } = useTranslation();
    const { searchSchemes, loading } = useSchemes();
    const [searchParams, setSearchParams] = useSearchParams();

    const [results, setResults] = useState([]);
    const [filters, setFilters] = useState({
        search: searchParams.get('search') || '',
        category: searchParams.get('category') || '',
        state: searchParams.get('state') || '',
        gender: searchParams.get('gender') || '',
        ageGroup: searchParams.get('ageGroup') || '',
        incomeGroup: searchParams.get('incomeGroup') || ''
    });

    const categoryOptions = [
        { value: 'Education', label: 'Education' },
        { value: 'Health', label: 'Health' },
        { value: 'Agriculture', label: 'Agriculture' },
        { value: 'Women', label: 'Women & Child' },
        { value: 'Employment', label: 'Employment' },
        { value: 'Housing', label: 'Housing' },
        { value: 'Social Security', label: 'Social Security' }
    ];

    const stateOptions = [
        { value: 'All', label: 'All India' },
        { value: 'Maharashtra', label: 'Maharashtra' },
        { value: 'Karnataka', label: 'Karnataka' },
        { value: 'Tamil Nadu', label: 'Tamil Nadu' },
        { value: 'Uttar Pradesh', label: 'Uttar Pradesh' },
        { value: 'Gujarat', label: 'Gujarat' }
    ];

    const genderOptions = [
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
        { value: 'All', label: 'All' }
    ];

    const ageOptions = [
        { value: '0-18', label: '0-18 years' },
        { value: '18-35', label: '18-35 years' },
        { value: '35-60', label: '35-60 years' },
        { value: '60-100', label: '60+ years' }
    ];

    const incomeOptions = [
        { value: '0-100000', label: 'Below ₹1 Lakh' },
        { value: '100000-300000', label: '₹1-3 Lakhs' },
        { value: '300000-500000', label: '₹3-5 Lakhs' },
        { value: '500000-1000000', label: '₹5-10 Lakhs' }
    ];

    useEffect(() => {
        const performSearch = async () => {
            const searchResults = await searchSchemes(filters);
            setResults(searchResults);
        };
        performSearch();
    }, [filters, searchSchemes]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
            if (value) params.set(key, value);
        });
        setSearchParams(params);
    };

    const clearFilters = () => {
        setFilters({ search: '', category: '', state: '', gender: '', ageGroup: '', incomeGroup: '' });
        setSearchParams({});
    };

    return (
        <div className="search-page">
            <div className="container">
                <div className="search-header">
                    <h1>{t('search.title')}</h1>
                    <form onSubmit={handleSearchSubmit} className="search-form">
                        <Input
                            name="search"
                            value={filters.search}
                            onChange={handleFilterChange}
                            placeholder={t('search.placeholder')}
                            icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>}
                        />
                        <Button type="submit">Search</Button>
                    </form>
                </div>

                <div className="search-layout">
                    <aside className="filters-sidebar">
                        <div className="filters-header">
                            <h3>{t('search.filters')}</h3>
                            <button type="button" onClick={clearFilters} className="clear-btn">{t('search.clearFilters')}</button>
                        </div>

                        <div className="filter-group">
                            <Input type="select" name="category" label={t('search.category')} value={filters.category} onChange={handleFilterChange} options={categoryOptions} />
                        </div>
                        <div className="filter-group">
                            <Input type="select" name="state" label={t('search.state')} value={filters.state} onChange={handleFilterChange} options={stateOptions} />
                        </div>
                        <div className="filter-group">
                            <Input type="select" name="gender" label={t('search.gender')} value={filters.gender} onChange={handleFilterChange} options={genderOptions} />
                        </div>
                        <div className="filter-group">
                            <Input type="select" name="ageGroup" label={t('search.ageGroup')} value={filters.ageGroup} onChange={handleFilterChange} options={ageOptions} />
                        </div>
                        <div className="filter-group">
                            <Input type="select" name="incomeGroup" label={t('search.incomeGroup')} value={filters.incomeGroup} onChange={handleFilterChange} options={incomeOptions} />
                        </div>
                    </aside>

                    <div className="search-results">
                        <div className="results-header">
                            <span>{results.length} {t('search.results')}</span>
                        </div>
                        {loading ? (
                            <div className="results-grid">
                                {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="skeleton scheme-skeleton"></div>)}
                            </div>
                        ) : results.length > 0 ? (
                            <div className="results-grid">
                                {results.map(scheme => <Card key={scheme.id} scheme={scheme} />)}
                            </div>
                        ) : (
                            <div className="no-results">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
                                <h3>{t('search.noResults')}</h3>
                                <p>Try adjusting your filters or search terms</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SchemeSearch;
