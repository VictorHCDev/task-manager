const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5189"

type ApiOptions = RequestInit & {
    auth?: boolean
};

class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

export const apiFetch = async <T = unknown>(
  path: string,
  options: ApiOptions = {}
): Promise<T> => {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  const headers = new Headers(options.headers);

  if (options.body)
    headers.set("Content-Type", "application/json");

  if (options.auth && token)
    headers.set("Authorization", `Bearer ${token}`);

  const body =
    options.body && typeof options.body !== "string"
      ? JSON.stringify(options.body)
      : options.body;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    body,
    headers,
    cache: "no-store",
    signal: controller.signal,
  });

  clearTimeout(timeout);

  if (!response.ok) {
    let message = "Erro na requisição";

    try {
      const data = await response.json();
      if (typeof data?.message === "string")
        message = data.message;
    } catch {}

    throw new ApiError(message, response.status);
  }

  if (response.status === 204)
    return null as T;

  const contentType = response.headers.get("content-type");

  if (contentType?.includes("application/json"))
    return (await response.json()) as T;

  return null as T;
};