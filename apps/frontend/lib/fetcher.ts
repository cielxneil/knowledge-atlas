const API_URL = process.env.NEXT_PUBLIC_API_URL;


export async function fetcher<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {

  if (!API_URL) {
    throw new Error(
      "NEXT_PUBLIC_API_URL is missing. Check your .env.local file."
    );
  }


  const url = `${API_URL}${endpoint}`;


  const response = await fetch(
    url,
    {
      cache: "no-store",

      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },

      ...options,
    }
  );


  if (!response.ok) {

    const errorText =
      await response.text();

    throw new Error(
      `API Error ${response.status}: ${errorText || response.statusText}`
    );
  }


  if (response.status === 204) {
    return {} as T;
  }


  return response.json();

}