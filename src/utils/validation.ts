export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export class ValidationService {
  static validateEmail(email: string): ValidationResult {
    const errors: string[] = [];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
      errors.push('Email is required');
    } else if (!emailRegex.test(email)) {
      errors.push('Please enter a valid email address');
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  static validatePassword(password: string): ValidationResult {
    const errors: string[] = [];
    
    if (!password) {
      errors.push('Password is required');
    } else if (password.length < 6) {
      errors.push('Password must be at least 6 characters long');
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  static validateRequired(value: string, fieldName: string): ValidationResult {
    const errors: string[] = [];
    
    if (!value || value.trim().length === 0) {
      errors.push(`${fieldName} is required`);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  static validateMinLength(value: string, minLength: number, fieldName: string): ValidationResult {
    const errors: string[] = [];
    
    if (value && value.length < minLength) {
      errors.push(`${fieldName} must be at least ${minLength} characters long`);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  static validateMaxLength(value: string, maxLength: number, fieldName: string): ValidationResult {
    const errors: string[] = [];
    
    if (value && value.length > maxLength) {
      errors.push(`${fieldName} must be no more than ${maxLength} characters long`);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  static validateNumeric(value: string, fieldName: string): ValidationResult {
    const errors: string[] = [];
    
    if (value && isNaN(Number(value))) {
      errors.push(`${fieldName} must be a valid number`);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  static validateRange(value: number, min: number, max: number, fieldName: string): ValidationResult {
    const errors: string[] = [];
    
    if (value < min || value > max) {
      errors.push(`${fieldName} must be between ${min} and ${max}`);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}
