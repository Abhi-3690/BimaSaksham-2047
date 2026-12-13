
const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8001";

export async function getHealth() {
  const response = await fetch(`${API_BASE}/api/health`);

  if (!response.ok) {
    throw new Error("Backend health check failed");
  }

  return response.json();
}

export async function getAIStatus() {
  const response = await fetch(`${API_BASE}/api/ai/status`);

  if (!response.ok) {
    throw new Error("AI status check failed");
  }

  return response.json();
}

export async function calculateFamilyShield(payload) {
  const response = await fetch(`${API_BASE}/api/family-shield/calculate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail?.[0]?.msg || "Unable to calculate protection gap."
    );
  }

  return data;
}
