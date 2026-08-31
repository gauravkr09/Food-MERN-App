const requiredAddressFields = [
  "firstName",
  "lastName",
  "email",
  "street",
  "city",
  "state",
  "zipcode",
  "country",
  "phone",
];

const normalizeAddress = (address = {}) => {
  return requiredAddressFields.reduce((result, field) => {
    result[field] = String(address[field] || "").trim();
    return result;
  }, {});
};

const getMissingAddressFields = (address = {}) => {
  const normalized = normalizeAddress(address);
  return requiredAddressFields.filter((field) => !normalized[field]);
};

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

module.exports = {
  getMissingAddressFields,
  isValidEmail,
  normalizeAddress,
  requiredAddressFields,
};
