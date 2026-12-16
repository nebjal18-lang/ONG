// Fonction Vercel : reçoit les formulaires du site et les envoie par email via Resend.
// Variables (Vercel > Settings > Environment Variables, sans PUBLIC_) :
//   RESEND_API_KEY  clé API Resend (secrète)
//   CONTACT_TO      adresse qui reçoit les messages
//   RESEND_FROM     expéditeur, ex. "GEDUS Sénégal <contact@votre-domaine.org>" (défaut : onboarding@resend.dev)
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const essais = new Map();

export default async function handler(req, res) {
  const retour = (ok) => { res.statusCode = 303; res.setHeader('Location', ok ? '/merci/' : '/merci/?erreur=1'); res.end(); };
  if (req.method !== 'POST') { res.statusCode = 405; return res.end('Méthode non autorisée'); }

  const corps = req.body && typeof req.body === 'object' ? req.body : {};
  if (corps._gotcha) return retour(true); // robot : on fait semblant

  // limite simple : 5 envois par heure et par adresse IP
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'inconnue';
  const maintenant = Date.now();
  const liste = (essais.get(ip) || []).filter((t) => maintenant - t < 3600000);
  if (liste.length >= 5) return retour(false);
  liste.push(maintenant); essais.set(ip, liste);

  const { RESEND_API_KEY, CONTACT_TO } = process.env;
  const from = process.env.RESEND_FROM || 'GEDUS Sénégal <onboarding@resend.dev>';
  if (!RESEND_API_KEY || !CONTACT_TO) return retour(false);

  const nomForm = String(corps.formulaire || 'contact').slice(0, 60);
  const champs = Object.entries(corps)
    .filter(([k, v]) => !k.startsWith('_') && k !== 'formulaire' && k !== 'consentement' && String(v).trim())
    .map(([k, v]) => [k.slice(0, 60), String(v).slice(0, 5000)]);
  if (!champs.length) return retour(false);

  const email = champs.find(([k, v]) => /mail|contact/i.test(k) && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));
  const html = champs.map(([k, v]) => `<p><strong>${esc(k)}</strong><br>${esc(v).replace(/\n/g, '<br>')}</p>`).join('');
  const texte = champs.map(([k, v]) => `${k} : ${v}`).join('\n\n');

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from, to: CONTACT_TO.split(',').map((s) => s.trim()),
        subject: `GEDUS Sénégal : formulaire ${nomForm}`,
        html, text: texte, ...(email ? { reply_to: email[1] } : {}),
      }),
    });
    return retour(r.ok);
  } catch {
    return retour(false);
  }
}
