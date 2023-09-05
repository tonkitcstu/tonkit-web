
export async function fetchAPI<TResponse>(
  url: string,
  config: RequestInit
): Promise<TResponse> {
  try {
    const response = await fetch(url, config);
    return await response.json()
  } catch (error) {
    // TODO implement error handler
    throw new Error("cannot fetch data")
  }
}
