const API_BASE_URL =
  process.env.REACT_APP_API_URL || "https://nandedbookbinding-backend.vercel.app";

/**
 * Shared fetch wrapper for backend API requests.
 */
async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json();
  return { ok: response.ok, status: response.status, data };
}

export function submitContact(formData) {
  return request("/api/contact", {
    method: "POST",
    body: JSON.stringify(formData),
  });
}

export function submitInquiry(formData) {
  return request("/api/inquiry", {
    method: "POST",
    body: JSON.stringify(formData),
  });
}

export { API_BASE_URL };
