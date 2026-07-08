import './Input.css';

const Input = ({
    type = 'text',
    label,
    name,
    value,
    onChange,
    placeholder,
    error,
    helperText,
    required = false,
    disabled = false,
    icon,
    options = [],
    className = '',
    ...props
}) => {
    const inputId = `input-${name}`;

    const renderInput = () => {
        const commonProps = {
            id: inputId,
            name,
            value,
            onChange,
            disabled,
            required,
            className: `input-field ${error ? 'input-error' : ''} ${icon ? 'input-with-icon' : ''}`,
            'aria-invalid': error ? 'true' : 'false',
            'aria-describedby': error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined,
            ...props
        };

        if (type === 'select') {
            return (
                <select {...commonProps}>
                    <option value="">{placeholder || 'Select an option'}</option>
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            );
        }

        if (type === 'textarea') {
            return (
                <textarea
                    {...commonProps}
                    placeholder={placeholder}
                    rows={4}
                />
            );
        }

        return (
            <input
                type={type}
                placeholder={placeholder}
                {...commonProps}
            />
        );
    };

    return (
        <div className={`input-wrapper ${className}`}>
            {label && (
                <label htmlFor={inputId} className="input-label">
                    {label}
                    {required && <span className="input-required">*</span>}
                </label>
            )}
            <div className="input-container">
                {icon && <span className="input-icon">{icon}</span>}
                {renderInput()}
            </div>
            {error && (
                <span id={`${inputId}-error`} className="input-error-text" role="alert">
                    {error}
                </span>
            )}
            {helperText && !error && (
                <span id={`${inputId}-helper`} className="input-helper-text">
                    {helperText}
                </span>
            )}
        </div>
    );
};

export default Input;
