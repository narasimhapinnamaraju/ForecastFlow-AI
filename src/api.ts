// API Utility to fetch data from our backend

export async function fetchForecast() {
  const response = await fetch('/api/forecast');
  if (!response.ok) throw new Error('Failed to fetch forecast');
  return response.json();
}

export async function fetchInsights() {
  const response = await fetch('/api/insights');
  if (!response.ok) throw new Error('Failed to fetch insights');
  return response.json();
}

export async function uploadDataset(file: File) {
  const formData = new FormData();
  formData.append('dataset', file);
  
  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });
  
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to upload dataset');
  }
  return response.json();
}
