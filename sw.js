/* Generated package metadata contains public site resources only. */
const {version,build,files}={"version":"2.3.0","build":"432681dd31cf405d","files":[{"name":"index.html","hash":"8f2f40d120203053d1efdc6a9f58362f183b515dc129cd76c3c286b1dcdc8cac","size":790625,"font":false},{"name":"jano-192.png","hash":"412f49d88c63f9302f172ca13285021a7d5e6966b5ea573784cb01900b725f78","size":20982,"font":false},{"name":"jano-512.png","hash":"8474ae1b49eecc23854df8cb252089bf15f429b6f42ce84f947b0e6b9d15911b","size":61548,"font":false},{"name":"jano-maskable.png","hash":"89cb52fa122d55caac3f78f92a50c3374e3ec1b08284f5fc20cfe68fb08d078d","size":62158,"font":false},{"name":"apple-touch-icon.png","hash":"b8c80fd1c5e39affaafa0943292746e7814a1553c109b30628628b373ed17c8e","size":18932,"font":false},{"name":"noto-serif-sc-16cea6dd9361.bin","hash":"16cea6dd9361b861e239e8455c4da1448661316db7c22c10a4c47dc1ed193322","size":8511539,"font":true},{"name":"jano-92cd3d6c18a0.js","hash":"92cd3d6c18a024d60bd3dd45ed297be8df736e062094d718dc220f36dcad42da","size":3613179,"font":false},{"name":"illustration-4bb964ca8cea.webp","hash":"4bb964ca8ceac6850c16ae75fce91c9f6761e7f54468de435a50caa23d976ba9","size":1048252,"font":false},{"name":"noto-sc-d4a1ccc43a27.bin","hash":"d4a1ccc43a2740b2d59f83b0dfa42244083dd073948a3133a6c9260ce6b3eb5d","size":6289331,"font":true},{"name":"manifest.webmanifest","hash":"fd7a79f03a95ed4d96315c4c74b7072d99051a3fca89ce2f7672644f30347a46","size":965,"font":false}]}
const root=self.registration.scope
const prefix='jano-transfer:'+new URL(root).pathname+'|'
const shell=prefix+'app-'+build
const fonts=prefix+'fonts'
const resources=new Map()
const required=files.filter(file=>!file.font)
const optional=files.filter(file=>file.font)
const loading=new Map()
for(const file of files){
  file.url=new URL(file.name==='index.html'?'./':file.name,root).href
  resources.set(file.url,file)
}
resources.set(new URL('index.html',root).href,resources.get(root))

async function verified(file){
  // A CDN deployment can briefly expose files from two revisions. A failed
  // verification leaves the previously installed, consistent revision active.
  for(const cache of ['default','reload']){
    const res=await fetch(file.url,{cache,mode:'same-origin',credentials:'omit',redirect:'error'})
    if(!res.ok||res.status!==200)continue
    const bytes=await res.clone().arrayBuffer()
    if(bytes.byteLength!==file.size)continue
    const hash=await crypto.subtle.digest('SHA-256',bytes)
    const hex=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('')
    if(hex===file.hash)return res
  }
  throw Error('Release file unavailable')
}
async function storeFile(cache,file){
  const res=await verified(file)
  await cache.put(file.url,res)
}
async function install(){
  const cache=await caches.open(shell)
  try{
    // All files in this cache are public. Neither editor state nor exported
    // files are sent to the worker. The two larger PDF fonts remain optional.
    await Promise.all(required.map(file=>storeFile(cache,file)))
  }catch(error){
    await caches.delete(shell)
    throw error
  }
}
async function activate(){
  const keys=await caches.keys()
  await Promise.all(keys.filter(k=>k.startsWith(prefix+'app-')&&k!==shell).map(k=>caches.delete(k)))
  if(keys.includes(fonts)){
    const cache=await caches.open(fonts)
    for(const req of await cache.keys())if(!resources.get(req.url)?.font)await cache.delete(req)
  }
  await self.clients.claim()
}
self.addEventListener('install',event=>event.waitUntil(install()))
// Let existing windows finish naturally. Never reload a user's unsaved work.
self.addEventListener('activate',event=>event.waitUntil(activate()))

async function respond(file){
  let cache
  try{
    cache=await caches.open(file.font?fonts:shell)
    const hit=await cache.match(file.url)
    if(hit)return hit
  }catch{/* Live fetch is still usable if on-device storage is blocked. */}
  if(!loading.has(file.url)){
    const load=verified(file).then(async res=>{
      if(cache)try{await cache.put(file.url,res.clone())}catch{}
      return res
    }).finally(()=>loading.delete(file.url))
    loading.set(file.url,load)
  }
  return (await loading.get(file.url)).clone()
}
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET'||req.headers.has('range'))return
  // Match exact, scope-relative paths. Leave other sites, arbitrary searches,
  // external links, user-created Blobs and API requests out of the app cache.
  const key=req.url.split('#',1)[0]
  const file=resources.get(key) || (req.mode==='navigate'&&
    (key===root+'?lang=en'||key===root+'?lang=zh'||key===root+'index.html?lang=en'||key===root+'index.html?lang=zh')
    ?resources.get(root):null)
  if(!file)return
  event.respondWith(respond(file).catch(()=>new Response('离线资源尚未准备好，请联网后重试。 Offline files are unavailable. Reconnect and try again.',{
    status:503,headers:{'Content-Type':'text/plain;charset=utf-8','Cache-Control':'no-store'}
  })))
})

async function status(){
  const ready=new Set((await (await caches.open(shell)).keys()).map(r=>r.url))
  const saved=new Set((await (await caches.open(fonts)).keys()).map(r=>r.url))
  const missing=optional.filter(file=>!saved.has(file.url))
  return {version,build,ready:required.every(file=>ready.has(file.url)),total:optional.length,
    count:optional.length-missing.length,bytes:missing.reduce((n,file)=>n+file.size,0)}
}
let queue=Promise.resolve()
self.addEventListener('message',event=>{
  const port=event.ports[0],op=event.data
  if(!port||!event.source?.url?.startsWith(root)||!['status','prepare','forget','repair'].includes(op))return
  queue=queue.then(async()=>{
    if(op==='prepare'){
      const cache=await caches.open(fonts)
      for(const file of optional){
        if(!await cache.match(file.url))await storeFile(cache,file)
      }
    }else if(op==='forget')await caches.delete(fonts)
    else if(op==='repair'){
      const cache=await caches.open(shell)
      for(const file of required)if(!await cache.match(file.url))await storeFile(cache,file)
    }
    port.postMessage(await status())
  }).catch(()=>port.postMessage({error:true}))
  event.waitUntil(queue)
})
