// Password validation: must include uppercase, lowercase, numbers, and symbols
const validatePassword = (password) => {
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSymbols = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
  const isLengthValid = password.length >= 8;

  return hasUpperCase && hasLowerCase && hasNumbers && hasSymbols && isLengthValid;
};

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePhoneNumber = (phone) => {
  const re = /^[0-9\-\+\(\)\s]+$/;
  return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

module.exports = {
  validatePassword,
  validateEmail,
  validatePhoneNumber
};
