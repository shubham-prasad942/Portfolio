const contact = {
  title: "Let's Connect",
  cont: `Have a project in mind or an opportunity to discuss?
  I'd love to hear from you.`,
};

export const validateContactField = (name, value) => {
  const trimmed = value?.trim() ?? "";
  if (name === "user_name") {
    if (trimmed.length < 2 || trimmed.length > 50) return "Name must be between 2 and 50 characters.";
    if (/\d/.test(trimmed)) return "Name cannot contain numbers.";
  }
  if (name === "user_email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return "Enter a valid email address.";
  }
  if (name === "subject" && (trimmed.length < 3 || trimmed.length > 100)) {
    return "Subject must be between 3 and 100 characters.";
  }
  if (name === "message" && (trimmed.length < 10 || trimmed.length > 1000)) {
    return "Message must be between 10 and 1000 characters.";
  }
  return "";
};

export const validateContactForm = (values) => {
  for (const name of ["user_name", "user_email", "subject", "message"]) {
    const error = validateContactField(name, values[name]);
    if (error) return error;
  }
  return null;
};

export default contact;
