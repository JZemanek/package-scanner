import type { Status } from "~~/shared/status.type";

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

export const returnAllStatuses = async ():Promise<Status[]> => {
  const response = await fetch('api/statuses', {
    method: 'GET',
    credentials: 'include',
    headers:{
      Accept: 'application/json'
    }
  });

  if(!response.ok){
    const error = await response.json();
    throw new Error(error);
  }

  const statuses = await response.json();
  return statuses;
}