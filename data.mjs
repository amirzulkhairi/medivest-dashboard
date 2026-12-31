export default async (request) => {
  if (request.method !== 'GET') return Response.json({error:'Method not allowed'}, {status:405});
  try {
    const url = process.env.GOOGLE_SCRIPT_URL, key = process.env.API_KEY;
    if (!url || !key) throw Error('Missing configuration');
    const response = await fetch(url, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({key}), redirect:'follow', signal:AbortSignal.timeout(20000)});
    if (!response.ok) throw Error('Upstream error');
    const result = await response.json();
    if (result.error || !Array.isArray(result.data)) throw Error('Invalid data');
    return Response.json(result, {headers:{'Cache-Control':'no-store'}});
  } catch (err) {
    return Response.json({error:'Unable to connect to Google Sheets. Check deployment and configuration.'},{status:502,headers:{'Cache-Control':'no-store'}});
  }
};
export const config = {path:'/api/data'};
