/**
 * Validation utilities for form inputs
 */

/**
 * Validates Indian phone number
 * Accepts formats: +91XXXXXXXXXX, 91XXXXXXXXXX, 0XXXXXXXXXX, XXXXXXXXXX (10 digits)
 */
export function validatePhoneNumber(phone: string): { valid: boolean; error?: string } {
  if (!phone || typeof phone !== "string") {
    return { valid: false, error: "Phone number is required" };
  }

  // Remove spaces and special characters except + and digits
  const cleaned = phone.replace(/\s+/g, "");

  // Check if it's a valid Indian phone number
  // Pattern: +91 followed by 10 digits, or 91 followed by 10 digits, or 0 followed by 10 digits, or just 10 digits
  const phoneRegex = /^(\+91|91|0)?[6-9]\d{9}$/;

  if (!phoneRegex.test(cleaned)) {
    return { 
      valid: false, 
      error: "Please enter a valid Indian phone number (10 digits starting with 6-9)" 
    };
  }

  return { valid: true };
}

/**
 * Validates age (must be >= 18)
 */
export function validateAge(age: string | number): { valid: boolean; error?: string } {
  if (age === "" || age === null || age === undefined) {
    return { valid: true }; // Age is optional
  }

  const ageNum = typeof age === "string" ? parseInt(age, 10) : age;

  if (isNaN(ageNum)) {
    return { valid: false, error: "Age must be a valid number" };
  }

  if (ageNum < 18) {
    return { valid: false, error: "Age must be 18 or older" };
  }

  if (ageNum > 100) {
    return { valid: false, error: "Please enter a valid age" };
  }

  return { valid: true };
}

/**
 * Validates salary (must be >= 0)
 */
export function validateSalary(salary: string | number): { valid: boolean; error?: string } {
  if (salary === "" || salary === null || salary === undefined) {
    return { valid: true }; // Salary is optional
  }

  const salaryNum = typeof salary === "string" ? parseFloat(salary) : salary;

  if (isNaN(salaryNum)) {
    return { valid: false, error: "Salary must be a valid number" };
  }

  if (salaryNum < 0) {
    return { valid: false, error: "Salary cannot be negative" };
  }

  if (salaryNum > 100000000) {
    return { valid: false, error: "Please enter a reasonable salary amount" };
  }

  return { valid: true };
}

/**
 * Validates work experience (must be >= 0)
 */
export function validateExperience(experience: string | number): { valid: boolean; error?: string } {
  if (experience === "" || experience === null || experience === undefined) {
    return { valid: true }; // Experience is optional
  }

  const expNum = typeof experience === "string" ? parseFloat(experience) : experience;

  if (isNaN(expNum)) {
    return { valid: false, error: "Experience must be a valid number" };
  }

  if (expNum < 0) {
    return { valid: false, error: "Experience cannot be negative" };
  }

  if (expNum > 50) {
    return { valid: false, error: "Please enter a valid experience (max 50 years)" };
  }

  return { valid: true };
}

/**
 * Validates required text field
 */
export function validateRequired(value: string, fieldName: string): { valid: boolean; error?: string } {
  if (!value || typeof value !== "string" || value.trim().length === 0) {
    return { valid: false, error: `${fieldName} is required` };
  }

  return { valid: true };
}

