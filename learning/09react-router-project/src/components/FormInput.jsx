function FormInput({
    label,
    type,
    name,
    placeholder,
    value,
    onChange,
    error,
    required
}) {
    return (
        <div>
            <label htmlFor={name}>{label}</label>

            <input
                id={name}
                type={type}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                aria-invalid={!!error}
                aria-describedby={error ? `${name}-error` : undefined}
            />

            {error && (
                <p id={`${name}-error`} role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}

export default FormInput;