const API_BASE_URL = "http://localhost:8080/api/v1/calci";

export async function add(a: number, b: number) {
  const response = await fetch(`${API_BASE_URL}/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ a, b }),
  });

  if (!response.ok) {
    throw new Error("Addition failed");
  }

  return response.json();
}

export async function subtract(a: number, b: number) {
  const response = await fetch(`${API_BASE_URL}/subtract`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ a, b }),
  });

  if (!response.ok) {
    throw new Error("Subtraction failed");
  }

  return response.json();
}