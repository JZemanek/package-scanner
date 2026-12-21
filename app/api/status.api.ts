export const SyncStatusesFromAllEshops = async () => {
    const response = await fetch('/api/statuses/sync-statuses', {
      method: 'GET',
      credentials: 'include',
      headers: {
        Accept: 'application/json'
      }
    });

      if (!response.ok) {
    return {
      success: false,
      message: response.statusText,
    };
  }

  return response.json();
};