// Receives songs and links shared from other Android apps, then hands them to the page. It does not store the page itself.
addEventListener('install',()=>skipWaiting())
addEventListener('activate',e=>e.waitUntil(clients.claim()))
addEventListener('fetch',e=>{
 if(e.request.method!=='POST'||new URL(e.request.url).pathname!==new URL('share',registration.scope).pathname)return
 e.respondWith((async()=>{
  const back=new URL('./?shared=1',registration.scope).href
  try{
   const form=await e.request.formData(),file=form.get('song'),words=['url','text','title'].map(k=>form.get(k)).filter(Boolean).join('\n')
   await caches.delete('shared');const store=await caches.open('shared')
   if(file?.size)await store.put('file',new Response(file,{headers:{'content-type':file.type||'audio/mpeg','x-name':encodeURIComponent(file.name)}}))
   await store.put('words',new Response(words))
  }catch{}
  return Response.redirect(back,303)
 })())
})
