  // src/components/Button.jsx
  // Reusable button component with different variants and sizes
  // Used across the app for consistent styling and behavior

  import React from 'react';

  /**
   * Button component with customizable variants and sizes
   *
   * @param {object} props - Component props
   * @param {React.ReactNode} props.children - Button content
   * @param {string} props.variant - Button style variant: 'primary', 'secondary', 'outline'
   * @param {string} props.size - Button size: 'sm', 'md', 'lg', 'xl'
   * @param {boolean} props.fullWidth - Whether button should take full width
   * @param {boolean} props.disabled - Whether button is disabled
   * @param {boolean} props.loading - Whether button is in loading state
   * @param {string} props.type - Button type: 'button', 'submit', 'reset'
   * @param {function} props.onClick - Click handler function
   * @param {string} props.className - Additional CSS classes
   */
  function Button({
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    disabled = false,
    loading = false,
    type = 'button',
    onClick,
    className = '',
    ...props
  }) {
    // Base styles applied to all buttons
    const baseStyles = 'font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    // Variant styles - different color schemes for different use cases
    const variantStyles = {
      primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 active:bg-blue-800 shadow-md hover:shadow-lg',
      secondary: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500 active:bg-green-800 shadow-md hover:shadow-lg',
      outline: 'bg-transparent border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 focus:ring-gray-500',
    };

    // Size styles - padding and text size for different button sizes
    const sizeStyles = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
      xl: 'px-10 py-5 text-xl',
    };

    // Combine all styles
    const buttonClasses = `
      ${baseStyles}
      ${variantStyles[variant] || variantStyles.primary}
      ${sizeStyles[size] || sizeStyles.md}
      ${fullWidth ? 'w-full' : ''}
      ${className}
    `.trim().replace(/\s+/g, ' ');

    return (
      <button
        type={type}
        className={buttonClasses}
        onClick={onClick}
        disabled={disabled || loading}
        {...props}
      >
        {/* Show loading spinner when in loading state */}
        {loading ? (
          <span className="flex items-center justify-center">
            <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5 text-current"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Loading...
          </span>
        ) : (
          children
        )}
      </button>
    );
  }

  export default Button;
