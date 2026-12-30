import {createHash} from 'node:crypto'

export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 const done=(status)=>res.status(status).json({ok:status===200})
 if(req.method!=='POST')return done(405)
 if(req.headers.origin!=='https://consulta-cnpj-nu.vercel.app')return done(403)
 if(req.headers['content-type']?.split(';')[0]!=='application/json')return done(415)
 if(Number(req.headers['content-length'])>30000)return done(413)
 const {name,phone,report,permission,website}=req.body||{}
 if(website||permission!=='simulacao-v1')return done(400)
 if(typeof name!=='string'||name.length>100||!/^\p{L}[\p{L}\p{M} .’'-]*$/u.test(name)||(name.match(/\p{L}/gu)||[]).length<2)return done(400)
 if(typeof phone!=='string'||!/^(?:1[1-9]|2[12478]|3[1-578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])(?:9\d{8}|[2-5]\d{7})$/.test(phone)||/^(\d)\1+$/.test(phone))return done(400)
 if(typeof report!=='string'||report.length>16000||!report.includes('*Resultado da simulação*')||!report.includes('Nome — '+name+'\n')||!report.includes('Profissão — ')||/https?:\/\/|[\u0000\u202a-\u202e]/i.test(report))return done(400)
 const number=report.match(/^WhatsApp — (.+)$/m)?.[1]?.replace(/\D/g,'')
 if(number!==phone)return done(400)
 const url=process.env.ZYCONT_MAIL_URL?.trim()
 if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url||''))return done(503)
 try{
 const key=createHash('sha256').update(report).digest('hex')
 const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key,phone,report,permission}),signal:AbortSignal.timeout(19000)})
 if(r.ok&&(await r.text()).trim()==='RECEBIDO')return done(200)
 }catch{}
 return done(502)
}
