export function validateStudent({ name, email, course }) {
  const errors = {};

  if (!name.trim()) {
    errors.name = "Name is required";
  } else if (!/^[A-Za-z ]+$/.test(name)) {
    errors.name = "Only letters and spaces are allowed";
  } else if (name.trim().length < 3) {
    errors.name = "Minimum 3 characters required";
  }

  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address";
  }

  if (!course.trim()) {
    errors.course = "Course is required";
  } else if (!/^[A-Za-z ]+$/.test(course)) {
    errors.course = "Only letters and spaces are allowed";
  } else if (course.trim().length < 2) {
    errors.course = "Minimum 2 characters required";
  }

  return errors;
}
