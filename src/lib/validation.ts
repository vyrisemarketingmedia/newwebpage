const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function assertHuman(formData: FormData) {
  const honeypot = clean(formData.get("website"));

  if (honeypot) {
    throw new Error("Spam detected.");
  }
}

function assertEmail(email: string) {
  if (!emailPattern.test(email)) {
    throw new Error("Please enter a valid email address.");
  }
}

export function parseContactLead(formData: FormData) {
  assertHuman(formData);

  const fullName = clean(formData.get("fullName"));
  const companyName = clean(formData.get("companyName"));
  const email = clean(formData.get("email"));
  const phone = clean(formData.get("phone"));
  const subject = clean(formData.get("subject"));
  const message = clean(formData.get("message"));

  if (!fullName || !email || !message) {
    throw new Error("Name, email, and message are required.");
  }

  assertEmail(email);

  return {
    full_name: fullName,
    company_name: companyName,
    email,
    phone,
    subject,
    message,
  };
}

export function parseChatbotLead(formData: FormData) {
  assertHuman(formData);

  const name = clean(formData.get("name"));
  const company = clean(formData.get("company"));
  const email = clean(formData.get("email"));
  const phone = clean(formData.get("phone"));
  const requirement = clean(formData.get("requirement"));

  if (!name || !email || !requirement) {
    throw new Error("Name, email, and requirement are required.");
  }

  assertEmail(email);

  return {
    name,
    company,
    email,
    phone,
    requirement,
  };
}

export function parseNewsletterLead(formData: FormData) {
  assertHuman(formData);

  const email = clean(formData.get("email"));

  if (!email) {
    throw new Error("Email is required.");
  }

  assertEmail(email);

  return { email };
}
