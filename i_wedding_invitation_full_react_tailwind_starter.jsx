# iWedding Invitation — Starter (React + Vite + Tailwind + Framer Motion)

This code bundle contains a runnable starter for **iWedding Invitation** — a premium online invitation creator. It's organized as multiple files in a single document for convenience. Copy each section into the corresponding file when you scaffold a Vite React project.

---

==== package.json ====
{
  "name": "iwedding-invitation",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "framer-motion": "^10.12.3",
    "qrcode.react": "^1.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.14.1",
    "satori": "^0.0.0",
    "axios": "^1.4.0"
  },
  "devDependencies": {
    "autoprefixer": "^10.4.14",
    "postcss": "^8.4.24",
    "tailwindcss": "^3.6.0",
    "vite": "^5.0.0"
  }
}

---

==== index.html ====
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>iWedding Invitation - Starter</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

---

==== tailwind.config.cjs ====
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        luxury: '#D9C29E', // soft gold
        cream: '#FBF7F2',
        rose: '#F6D1D1'
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        script: ['Great Vibes', 'cursive'],
        sans: ['Poppins', 'sans-serif']
      }
    }
  },
  plugins: []
}

---

==== postcss.config.cjs ====
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
}

---

==== src/main.jsx ====
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

---

==== src/styles.css ====
@import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:wght@400;700&family=Poppins:wght@300;400;600;700&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

html, body, #root { height: 100%; }
body { @apply bg-cream text-gray-800 font-sans }

/* small luxury touches */
.btn-gold { @apply bg-luxury text-white px-4 py-2 rounded-2xl shadow-md font-semibold }
.card { @apply bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg }

/* particle placeholder */
.particles { position: absolute; inset: 0; pointer-events: none }

---

==== src/App.jsx ====
import React, { useState, useEffect } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Home from './pages/Home'
import TemplatePreview from './pages/TemplatePreview'
import CreateInvitation from './pages/CreateInvitation'
import InvitationPage from './pages/InvitationPage'
import AdminDashboard from './pages/AdminDashboard'
import { motion } from 'framer-motion'

export default function App() {
  return (
    <div className="min-h-screen relative">
      <nav className="w-full px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-luxury flex items-center justify-center text-white font-bold">IW</div>
          <div className="hidden md:block">
            <div className="font-serif text-xl">iWedding</div>
            <div className="text-xs text-gray-500">Premium Invitation Builder</div>
          </div>
        </Link>
        <div className="flex gap-3">
          <Link to="/templates" className="text-sm">Templates</Link>
          <Link to="/create" className="btn-gold">Buat Undangan</Link>
          <Link to="/admin" className="text-sm">Admin</Link>
        </div>
      </nav>

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="px-6 pb-24"
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/templates" element={<TemplatePreview />} />
          <Route path="/create" element={<CreateInvitation />} />
          <Route path="/i/:slug" element={<InvitationPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </motion.main>

      {/* decorative particles layer */}
      <div className="particles" aria-hidden>
        {/* simple CSS/Canvas particles mount point */}
      </div>

      <footer className="w-full py-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} iWedding Invitation — Built with ❤️</footer>
    </div>
  )
}

---

==== src/pages/Home.jsx ====
import React from 'react'
import { Link } from 'react-router-dom'
import ThemeCard from '../ui/ThemeCard'

const demoThemes = [
  { id: 'gold', name: 'Elegant Gold' },
  { id: 'floral', name: 'Floral Romance' },
  { id: 'rustic', name: 'Rustic Charm' },
  { id: 'minimal', name: 'Minimal White' },
  { id: 'black', name: 'Black Luxury' },
  { id: 'pastel', name: 'Pastel Dream' },
  { id: 'rose', name: 'Rose Gold' },
  { id: 'vintage', name: 'Vintage' },
  { id: 'modern', name: 'Modern Chic' },
  { id: 'boho', name: 'Boho Garden' }
]

export default function Home() {
  return (
    <section className="max-w-6xl mx-auto pt-6">
      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h1 className="font-serif text-5xl mb-4">Buat undangan pernikahan digital yang terlihat <span className="text-luxury">mahal</span> dan elegan</h1>
          <p className="text-gray-600 mb-6">iWedding Invitation membantu Anda membuat undangan online custom cepat, responsif, dan penuh animasi — siap untuk bisnis.</p>
          <div className="flex gap-3">
            <Link to="/create" className="btn-gold">Mulai Sekarang</Link>
            <Link to="/templates" className="px-4 py-2 rounded-2xl border">Lihat Template</Link>
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-2">Contoh Tema Populer</h3>
          <div className="grid grid-cols-2 gap-3">
            {demoThemes.slice(0, 6).map(t => <ThemeCard key={t.id} theme={t} />)}
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-serif mb-4">Kenapa pilih iWedding?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card">Full custom editor, tema premium, QR & share</div>
          <div className="card">Integrasi Maps & Music player</div>
          <div className="card">Admin dashboard & multi-customer URL</div>
        </div>
      </section>
    </section>
  )
}

---

==== src/ui/ThemeCard.jsx ====
import React from 'react'
import { Link } from 'react-router-dom'

export default function ThemeCard({ theme }){
  return (
    <div className="p-3 rounded-xl border hover:shadow-lg transition">
      <div className="h-28 rounded-md bg-gradient-to-br from-white to-rose/20 flex items-end p-3">
        <div>
          <div className="font-semibold">{theme.name}</div>
          <div className="text-xs text-gray-500">Modern • Elegan</div>
        </div>
      </div>
      <div className="flex gap-2 mt-3">
        <Link to="/create" className="text-sm text-luxury">Pilih</Link>
        <Link to="/templates" className="text-xs text-gray-400">Preview</Link>
      </div>
    </div>
  )
}

---

==== src/pages/TemplatePreview.jsx ====
import React from 'react'
import ThemeCard from '../ui/ThemeCard'

export default function TemplatePreview(){
  const themes = new Array(10).fill(0).map((_,i)=>({id:i,name:`Tema ${i+1}`}))
  return (
    <section className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-serif mb-6">Template Preview</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {themes.map(t => <ThemeCard key={t.id} theme={t} />)}
      </div>
    </section>
  )
}

---

==== src/pages/CreateInvitation.jsx ====
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import QRCode from 'qrcode.react'

export default function CreateInvitation(){
  const navigate = useNavigate()
  const [form, setForm] = useState({
    groom: '', bride: '', date: '', time: '', venue: '', address: '', theme: 'gold', musicUrl: '', photos: [], rsvpEmail: ''
  })

  function handleFile(e){
    const files = Array.from(e.target.files)
    // simple local preview — convert to objectURLs
    const photos = files.map(f => ({ name: f.name, url: URL.createObjectURL(f) }))
    setForm(prev=>({...prev, photos: prev.photos.concat(photos)}))
  }

  function handleCreate(){
    // fake create: generate slug and navigate
    const slug = `${(form.groom||'groom').toLowerCase().replace(/\s+/g,'-')}-${(form.bride||'bride').toLowerCase().replace(/\s+/g,'-')}`
    // persist to localStorage as demo backend
    const payload = { ...form, slug, createdAt: new Date().toISOString() }
    localStorage.setItem('iwedding:'+slug, JSON.stringify(payload))
    navigate(`/i/${slug}`)
  }

  return (
    <section className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-serif mb-4">Buat Undangan Baru</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card">
          <label className="block">Nama Mempelai Pria<input className="w-full mt-2 p-2 rounded-md border" value={form.groom} onChange={e=>setForm({...form,groom:e.target.value})} /></label>
          <label className="block mt-3">Nama Mempelai Wanita<input className="w-full mt-2 p-2 rounded-md border" value={form.bride} onChange={e=>setForm({...form,bride:e.target.value})} /></label>
          <label className="block mt-3">Tanggal & Waktu<input type="date" className="w-full mt-2 p-2 rounded-md border" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} /></label>
          <label className="block mt-3">Tempat<input className="w-full mt-2 p-2 rounded-md border" value={form.venue} onChange={e=>setForm({...form,venue:e.target.value})} /></label>
          <label className="block mt-3">Alamat (untuk Maps)<input className="w-full mt-2 p-2 rounded-md border" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} /></label>
          <label className="block mt-3">Upload Foto (galeri)<input type="file" multiple accept="image/*" onChange={handleFile} className="mt-2" /></label>
          <label className="block mt-3">Link Musik (MP3 URL atau file hosting)<input className="w-full mt-2 p-2 rounded-md border" value={form.musicUrl} onChange={e=>setForm({...form,musicUrl:e.target.value})} /></label>

          <div className="mt-4 flex gap-2">
            <button className="btn-gold" onClick={handleCreate}>Buat & Pratinjau</button>
            <button className="px-4 py-2 rounded-2xl border" onClick={()=>{navigator.clipboard && navigator.clipboard.writeText(JSON.stringify(form))}}>Simpan Draft</button>
          </div>
        </div>

        <div className="card">
          <h4 className="font-semibold mb-2">Pratinjau Singkat</h4>
          <div className="border rounded-lg p-3">
            <div className="text-center">
              <div className="text-2xl font-script">{form.groom || 'Groom'} & {form.bride || 'Bride'}</div>
              <div className="text-sm text-gray-500">{form.date || 'Tanggal'} • {form.time || 'Waktu'}</div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {form.photos.map(p => <img key={p.url} src={p.url} className="h-20 w-full object-cover rounded-md" alt={p.name} />)}
            </div>
            <div className="mt-3 text-xs text-gray-400">Link Undangan: <span className="break-all">/i/{(form.groom||'groom').toLowerCase().replace(/\s+/g,'-')}-{(form.bride||'bride').toLowerCase().replace(/\s+/g,'-')}</span></div>
            <div className="mt-3 text-center">
              <QRCode value={window.location.href} size={96} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

---

==== src/pages/InvitationPage.jsx ====
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function InvitationPage(){
  const { slug } = useParams()
  const [data, setData] = useState(null)
  const [rsvp, setRsvp] = useState({name:'',attend:'yes',message:''})
  const [musicOn, setMusicOn] = useState(true)

  useEffect(()=>{
    const stored = localStorage.getItem('iwedding:'+slug)
    if(stored) setData(JSON.parse(stored))
  },[slug])

  function submitRsvp(e){
    e.preventDefault()
    // store simple RSVP list in localStorage
    const key = 'iwedding:rsvps:'+slug
    const list = JSON.parse(localStorage.getItem(key)||'[]')
    list.push({...rsvp, at: new Date().toISOString()})
    localStorage.setItem(key, JSON.stringify(list))
    alert('Terima kasih, RSVP tersimpan')
    setRsvp({name:'',attend:'yes',message:''})
  }

  if(!data) return <div className="max-w-3xl mx-auto card">Undangan tidak ditemukan. Pastikan URL sudah benar.</div>

  return (
    <section className="max-w-3xl mx-auto card text-center relative overflow-hidden">
      {/* subtle background petal decoration */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">/* Petals canvas mount */</div>

      <div className="py-10">
        <div className="font-script text-5xl">{data.groom} & {data.bride}</div>
        <div className="mt-2 text-gray-500">{data.date} • {data.time}</div>

        <div className="mt-6">
          {data.photos?.length ? (
            <div className="grid grid-cols-2 gap-3">
              {data.photos.map((p,i)=> <img src={p.url} key={i} className="rounded-md object-cover h-40 w-full" />)}
            </div>
          ) : <div className="text-sm text-gray-400">Tidak ada foto</div>}
        </div>

        <div className="mt-6">
          <h4 className="font-semibold">Lokasi</h4>
          <div className="text-sm">{data.address}</div>
          {/* Google Maps embed (replace API / embed link) */}
          <div className="mt-3">
            <iframe title="maps" width="100%" height="240" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(data.address||data.venue||'')}&output=embed`} className="rounded-md border-0" />
          </div>
        </div>

        <div className="mt-6">
          <h4 className="font-semibold">Kirim Ucapan & RSVP</h4>
          <form onSubmit={submitRsvp} className="grid gap-2 mt-3">
            <input required value={rsvp.name} onChange={e=>setRsvp({...rsvp,name:e.target.value})} placeholder="Nama" className="p-2 rounded-md border" />
            <select value={rsvp.attend} onChange={e=>setRsvp({...rsvp,attend:e.target.value})} className="p-2 rounded-md border">
              <option value="yes">Hadir</option>
              <option value="no">Tidak Hadir</option>
            </select>
            <textarea value={rsvp.message} onChange={e=>setRsvp({...rsvp,message:e.target.value})} placeholder="Ucapan singkat" className="p-2 rounded-md border" />
            <div className="flex gap-2 justify-center">
              <button className="btn-gold" type="submit">Kirim RSVP</button>
              <button type="button" className="px-4 py-2 rounded-2xl border" onClick={()=>{navigator.clipboard?.writeText(window.location.href)}}>Salin Link</button>
            </div>
          </form>
        </div>

        {/* music player */}
        {data.musicUrl && (
          <audio autoPlay={musicOn} controls className="mt-6 w-full">
            <source src={data.musicUrl} />
          </audio>
        )}
      </div>
    </section>
  )
}

---

==== src/pages/AdminDashboard.jsx ====
import React, { useEffect, useState } from 'react'

export default function AdminDashboard(){
  const [invitations, setInvitations] = useState([])

  useEffect(()=>{
    // scan localStorage for demo items
    const items = []
    for(let i=0;i<localStorage.length;i++){
      const k = localStorage.key(i)
      if(k?.startsWith('iwedding:') && !k.includes('rsvps:')){
        try{ items.push(JSON.parse(localStorage.getItem(k))) }catch(e){}
      }
    }
    setInvitations(items)
  },[])

  function del(slug){
    if(confirm('Hapus undangan ini?')){
      localStorage.removeItem('iwedding:'+slug)
      setInvitations(inv=>inv.filter(i=>i.slug!==slug))
    }
  }

  return (
    <section className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-serif mb-6">Admin Dashboard</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {invitations.map(i=> (
          <div key={i.slug} className="card">
            <div className="font-semibold">{i.groom} & {i.bride}</div>
            <div className="text-xs text-gray-500">{i.date}</div>
            <div className="mt-2 flex gap-2">
              <a className="text-sm text-luxury" href={`/i/${i.slug}`} target="_blank">Open</a>
              <button className="text-sm text-red-500" onClick={()=>del(i.slug)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

---

==== README.md ====
# iWedding Invitation — Starter

## Cara jalankan (lokal)
1. Pastikan Node.js terinstall (v18+ recommended).
2. Buat project baru lalu tempel file-file pada direktori sesuai nama file di atas.
3. Jalankan:

```bash
npm install
npm run dev
```

4. Buka `http://localhost:5173` (default Vite port)

## Catatan & pengembangan lebih lanjut
- Ini starter berbasis localStorage untuk demo. Untuk produksi, buat backend (Firebase, Supabase, atau custom Node/Google Apps Script) untuk menyimpan data, upload foto, dan generate slug unik.
- Integrasi Google Maps: replace iframe with Maps JavaScript API for advanced markers — but you'll need an API key.
- Music upload: implement server-side upload + static hosting (S3, Cloudinary) or use direct MP3 URLs.
- Payment / Rekening: add admin-managed payment fields & copy-to-clipboard button. For real transactions, integrasi midtrans/duitku/stripe.
- QR code & share: qrcode.react sudah disertakan.
- Templates manager & theme editor: create theme JSON and apply classes/styling dynamically.
- For animations, Framer Motion di-declare di package.json — extend motion variants per component.

---

==== END ====
