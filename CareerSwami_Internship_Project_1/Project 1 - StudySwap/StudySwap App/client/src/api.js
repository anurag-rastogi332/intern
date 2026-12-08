const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
async function request(path, options={}) {
  const response = await fetch(`${API}${path}`, { headers:{'Content-Type':'application/json', ...(options.headers||{})}, ...options });
  const data = await response.json().catch(()=>({message:'Invalid server response.'}));
  if (!response.ok) { const error = new Error(data.message || 'Request failed.'); error.details=data.errors || []; throw error; }
  return data;
}
export const api = { sessions:(query='')=>request(`/sessions${query}`), book:(id,body)=>request(`/sessions/${id}/bookings`,{method:'POST',body:JSON.stringify(body)}), bookings:(email)=>request(`/bookings?email=${encodeURIComponent(email)}`), cancel:(id)=>request(`/bookings/${id}`,{method:'DELETE'}) };
