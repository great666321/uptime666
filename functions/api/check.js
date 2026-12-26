const ALLOWED=new Set(["cfnode666.pages.dev","warpsub666.pages.dev","imgbed666.pages.dev","2fa666lite.pages.dev","nav666321.pages.dev","parse666321.pages.dev","ghproxy666.pages.dev","cfip666.pages.dev","cfnext666.pages.dev","bark666.pages.dev","ntfy666321.pages.dev","tv666321.pages.dev","music666321.pages.dev","ip666321.pages.dev","wallpaper666321.pages.dev","speed666321.pages.dev","imgtool666321.pages.dev","mail.great666.dpdns.org","cloudmail.great666.dpdns.org","trans666321.pages.dev"]);
export async function onRequestGet({request}){
  const host=new URL(request.url).searchParams.get('host')||'';
  const headers={'content-type':'application/json;charset=utf-8','cache-control':'no-store'};
  if(!ALLOWED.has(host))return new Response(JSON.stringify({ok:false,error:'not allowed'}),{status:400,headers});
  const start=Date.now();
  try{
    const r=await fetch('https://'+host+'/',{redirect:'follow',signal:AbortSignal.timeout(8000),headers:{'user-agent':'uptime666 status check'}});
    const ms=Date.now()-start;
    try{await r.body?.cancel()}catch(e){}
    return new Response(JSON.stringify({ok:r.status<500,status:r.status,ms,host}),{headers});
  }catch(e){
    return new Response(JSON.stringify({ok:false,status:0,ms:Date.now()-start,host,error:String(e)}),{headers});
  }
}
