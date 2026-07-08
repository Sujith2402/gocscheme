import { Link } from 'react-router-dom';
import './Card.css';

const Card = ({
    scheme,
    variant = 'default',
    showBadge = true,
    onClick,
    className = ''
}) => {
    const getCategoryColor = (category) => {
        const colors = {
            'Education': 'badge-primary',
            'Health': 'badge-success',
            'Agriculture': 'badge-warning',
            'Women': 'badge-danger',
            'Employment': 'badge-primary',
            'Housing': 'badge-success',
            'Social Security': 'badge-warning',
            'Default': 'badge-primary'
        };
        return colors[category] || colors['Default'];
    };

    return (
        <article
            className={`scheme-card ${variant === 'featured' ? 'scheme-card-featured' : ''} ${className}`}
            onClick={onClick}
        >
            <div className="scheme-card-header">
                {showBadge && scheme.category && (
                    <span className={`badge ${getCategoryColor(scheme.category)}`}>
                        {scheme.category}
                    </span>
                )}
                {scheme.isNew && (
                    <span className="badge badge-success">New</span>
                )}
            </div>

            <div className="scheme-card-body">
                <h3 className="scheme-card-title">{scheme.name}</h3>
                <p className="scheme-card-description">
                    {scheme.description?.length > 120
                        ? `${scheme.description.substring(0, 120)}...`
                        : scheme.description}
                </p>

                <div className="scheme-card-meta">
                    {scheme.targetStates && (
                        <span className="meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                            {scheme.targetStates.includes('All') ? 'All India' : scheme.targetStates[0]}
                        </span>
                    )}
                    {scheme.incomeRange?.max && (
                        <span className="meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                            </svg>
                            ≤ ₹{(scheme.incomeRange.max / 100000).toFixed(1)}L
                        </span>
                    )}
                </div>
            </div>

            <div className="scheme-card-footer">
                <Link to={`/scheme/${scheme.id}`} className="scheme-card-link">
                    View Details
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </Link>
                {scheme.score && (
                    <span className="match-score">
                        {Math.round(scheme.score)}% Match
                    </span>
                )}
            </div>
        </article>
    );
};

export default Card;
