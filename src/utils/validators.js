// Validators
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePassword = (password) => {
  return password.length >= 8;
};

const validatePhone = (phone) => {
  const re = /^[0-9]{10,15}$/;
  return re.test(phone);
};

const validateRequired = (value) => {
  return value && value.trim().length > 0;
};

export { validateEmail, validatePassword, validatePhone, validateRequired };
