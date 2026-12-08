/* Vercel serverless function: sends contact-form enquiries through Resend.
   Env vars (Vercel → Settings → Environment Variables):
     RESEND_API_KEY  required
     RESEND_FROM     e.g. "Spinelli Prestige <projects@yourverifieddomain.com.au>" (must be a verified Resend domain)
     CONTACT_TO      defaults to adam@spinellire.com */
const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
module.exports=async(req,res)=>{
  if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({ok:false})}
  const b=typeof req.body==='string'?JSON.parse(req.body||'{}'):(req.body||{});
  if(b.website) return res.status(200).json({ok:true});            // honeypot: bots fill this in
  const name=String(b.name||'').trim().slice(0,120),email=String(b.email||'').trim().slice(0,200),
        phone=String(b.phone||'').trim().slice(0,60),project=String(b.project||'General enquiry').slice(0,120),msg=String(b.msg||'').trim().slice(0,5000);
  if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ok:false,error:'Please enter your name and a valid email.'});
  if(!process.env.RESEND_API_KEY) return res.status(500).json({ok:false,error:'Email is not configured.'});
  const r=await fetch('https://api.resend.com/emails',{method:'POST',
    headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},
    body:JSON.stringify({
      from:process.env.RESEND_FROM||'Spinelli Prestige <onboarding@resend.dev>',
      to:[process.env.CONTACT_TO||'adam@spinellire.com'],
      reply_to:email,
      subject:`New enquiry: ${project} (${name})`,
      html:`<h2>New website enquiry</h2><p><b>Project:</b> ${esc(project)}</p><p><b>Name:</b> ${esc(name)}</p><p><b>Email:</b> ${esc(email)}</p><p><b>Phone:</b> ${esc(phone)||'-'}</p><p><b>Message:</b><br>${esc(msg).replace(/\n/g,'<br>')||'-'}</p>`,
      text:`Project: ${project}\nName: ${name}\nEmail: ${email}\nPhone: ${phone||'-'}\n\n${msg}`})});
  if(!r.ok){console.error('Resend',r.status,await r.text());return res.status(502).json({ok:false,error:'We could not send your enquiry. Please email us directly.'})}
  return res.status(200).json({ok:true});
};
