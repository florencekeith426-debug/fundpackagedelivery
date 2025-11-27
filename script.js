/*
 Neutral demo tracking script
 - Generates a mock timeline and status for demo purposes
 - Replace with API calls for real-world use
*/

const sampleData = {
  '395195372590': {
    id: '395195372590',
    status: 'In Transit',
    update: 'Package scanned and moving to next facility.',
    security: 'Tier‑3 (High Value)',
    timeline: [
      {date:'2025-11-24', text:'Package registered at origin facility.'},
      {date:'2025-11-25', text:'Arrived at regional dispatch center.'},
      {date:'2025-11-26', text:'Cleared for final verification.'},
      {date:'2025-11-26 22:10', text:'Recipient identification was requested.'}
    ],
    notes: [
      'Verification required for release.',
      'Contact recipient for identity confirmation.'
    ]
  },
  'demo': {
    id: 'DEMO-000',
    status: 'Delivered',
    update: 'Delivered to a secure pickup point.',
    security: 'Standard',
    timeline: [
      {date:'2025-11-20', text:'Shipment created.'},
      {date:'2025-11-21', text:'In transit.'},
      {date:'2025-11-23', text:'Delivered.'}
    ],
    notes: ['Proof of delivery available on record.']
  }
};

function $(id){return document.getElementById(id)}
function renderResult(data){
  if(!data) return;
  $('r-id').textContent = data.id;
  $('r-status').textContent = data.status;
  $('r-update').textContent = data.update;
  $('r-security').textContent = data.security;
  const tl = $('timeline');
  tl.innerHTML = '';
  data.timeline.forEach(item=>{
    const li = document.createElement('li');
    li.innerHTML = `<strong>${item.date}</strong><div style="margin-top:6px;color:var(--muted);font-size:14px">${item.text}</div>`;
    tl.appendChild(li);
  });
  const notes = $('notes');
  notes.innerHTML = '';
  data.notes.forEach(n=>{
    const li = document.createElement('li');
    li.textContent = n;
    notes.appendChild(li);
  });
  // show area
  $('result').classList.remove('hidden');
}

function trackId(id){
  if(!id) return alert('Please enter a tracking ID.');
  const data = sampleData[id] || {
    id: id,
    status: 'Unknown',
    update: 'No data found for this tracking ID in demo mode.',
    security: 'Unknown',
    timeline: [{date:new Date().toISOString().slice(0,10), text:'No recorded events.'}],
    notes: ['This is a demo result. Connect to a real API for live data.']
  };
  renderResult(data);
  // update URL (no reload) for shareable link
  const url = new URL(window.location);
  url.searchParams.set('id', id);
  window.history.replaceState({}, '', url);
}

document.addEventListener('DOMContentLoaded', ()=>{
  const btn = $('btnTrack');
  btn.addEventListener('click', ()=>trackId($('trackingInput').value.trim()));
  $('btnCopy').addEventListener('click', ()=>{
    const share = location.href;
    navigator.clipboard.writeText(share).then(()=>alert('Link copied to clipboard'));
  });
  $('btnPrint').addEventListener('click', ()=>window.print());
  // theme toggle
  $('themeToggle').addEventListener('click', ()=>{
    document.body.classList.toggle('dark');
  });
  // check URL param
  const params = new URLSearchParams(location.search);
  const id = params.get('id') || $('trackingInput').value.trim();
  if(id) trackId(id);
});
