export function validatePassword(password) {
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const noSpace = !/\s/.test(password);
    return hasUpper && hasLower && hasNumber && hasSpecial && noSpace && password.length >= 8;
  }
  