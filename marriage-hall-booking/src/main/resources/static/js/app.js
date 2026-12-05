const API = '/api/v1/hall-bookings';
let currentRows = [];
const $ = (id) => document.getElementById(id);
const form = $('bookingForm');
$('customerName').addEventListener('input', function () {
    this.value = this.value.replace(/[^a-zA-Z]/g, '');
});
const toast = new bootstrap.Toast($('toast'), {delay: 3500});
function notify(message, error=false){ $('toastMessage').textContent=message; $('toast').classList.toggle('text-bg-danger',error); $('toast').classList.toggle('text-bg-primary',!error); toast.show(); }
function todayIso(){ const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
$('eventDate').min=todayIso();
const customerName = $('customerName');

customerName.addEventListener('input', function () {
    this.value = this.value
        .replace(/[^a-zA-Z ]/g, '')
        .replace(/\s+/g, ' ')
        .replace(/^\s+/, '');
});

customerName.addEventListener('blur', function () {
    this.value = this.value.trim();
});
async function api(url, options={}){ const res=await fetch(url,{headers:{'Content-Type':'application/json',...(options.headers||{})},...options}); if(!res.ok){let message=`Request failed (${res.status})`;try{const data=await res.json();message=data.error||message;}catch{} throw new Error(message);} if(res.status===204)return null; return res.json(); }
function statusBadge(status){const cls=status==='CONFIRMED'?'success':status==='PENDING'?'warning':'secondary';return `<span class="badge text-bg-${cls} badge-status">${status}</span>`;}
function render(rows){currentRows=rows; if(!rows.length){$('bookingTable').innerHTML='<tr><td colspan="8" class="text-center text-muted py-4">No booking records found.</td></tr>';return;}
 $('bookingTable').innerHTML=rows.map((r,index)=>`<tr><td>${index+1}</td><td>${escapeHtml(r.customerName)}</td><td>${escapeHtml(r.hallName)}</td><td>${r.eventDate}</td><td>${r.hallCapacity}</td><td>₹${Number(r.rentAmount).toLocaleString('en-IN',{minimumFractionDigits:2})}</td><td>${statusBadge(r.bookingStatus)}</td><td class="text-nowrap"><button class="btn btn-sm btn-outline-primary me-1" onclick="editBooking(${r.bookingId})">Edit</button><button class="btn btn-sm btn-outline-danger" onclick="deleteBooking(${r.bookingId})">Delete</button></td></tr>`).join('');
 $('totalCount').textContent=rows.length; $('confirmedCount').textContent=rows.filter(r=>r.bookingStatus==='CONFIRMED').length; $('pendingCount').textContent=rows.filter(r=>r.bookingStatus==='PENDING').length; }
function escapeHtml(value){return String(value??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));}
async function loadAll(){try{render(await api(API));}catch(e){notify(e.message,true);$('bookingTable').innerHTML='<tr><td colspan="8" class="text-center text-danger">Could not load records. Check MySQL and backend startup.</td></tr>';}}
form.addEventListener('submit',async ev=>{ev.preventDefault();const id=$('bookingId').value;const payload={customerName:$('customerName').value.trim(),hallName:$('hallName').value.trim(),eventDate:$('eventDate').value,hallCapacity:Number($('hallCapacity').value),rentAmount:Number($('rentAmount').value),bookingStatus:$('bookingStatus').value};try{const saved=await api(id?`${API}/${id}`:API,{method:id?'PUT':'POST',body:JSON.stringify(payload)});notify(id?'Booking updated.':'Booking created.');clearForm();await loadAll();}catch(e){notify(e.message,true);}});
window.editBooking=async id=>{try{const b=await api(`${API}/${id}`);$('bookingId').value=b.bookingId;$('customerName').value=b.customerName;$('hallName').value=b.hallName;$('eventDate').value=b.eventDate;$('eventDate').min=todayIso();$('hallCapacity').value=b.hallCapacity;$('rentAmount').value=b.rentAmount;$('bookingStatus').value=b.bookingStatus;$('saveBtn').textContent='Update Booking';window.scrollTo({top:0,behavior:'smooth'});}catch(e){notify(e.message,true);}};
window.deleteBooking=async id=>{if(!confirm(`Delete booking #${id}? This cannot be undone.`))return;try{await api(`${API}/${id}`,{method:'DELETE'});notify('Booking deleted.');await loadAll();}catch(e){notify(e.message,true);}};
function clearForm(){form.reset();$('bookingId').value='';$('eventDate').min=todayIso();$('saveBtn').textContent='Save Booking';}
$('resetBtn').addEventListener('click',clearForm);$('refreshBtn').addEventListener('click',loadAll);$('clearFilters').addEventListener('click',()=>{ $('filterStatus').value='';$('filterCapacity').value='';$('filterStart').value='';$('filterEnd').value='';loadAll();});
$('applyFilters').addEventListener('click',async()=>{const status=$('filterStatus').value,cap=$('filterCapacity').value,start=$('filterStart').value,end=$('filterEnd').value;try{let rows;if(start||end){if(!start||!end){notify('Enter both start and end dates.',true);return;}rows=await api(`${API}/reports/dates?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`);}else if(cap){rows=await api(`${API}/reports/capacity?minCapacity=${encodeURIComponent(cap)}`);}else if(status){rows=await api(`${API}/reports/status?status=${encodeURIComponent(status)}`);}else{rows=await api(API);}if(status)rows=rows.filter(r=>r.bookingStatus.toLowerCase()===status.toLowerCase());if(cap)rows=rows.filter(r=>r.hallCapacity>=Number(cap));if(start)rows=rows.filter(r=>r.eventDate>=start);if(end)rows=rows.filter(r=>r.eventDate<=end);render(rows);}catch(e){notify(e.message,true);}});
$('exportCsv').addEventListener('click',()=>{if(!currentRows.length){notify('No rows to export.',true);return;}const cols=['bookingId','customerName','hallName','eventDate','hallCapacity','rentAmount','bookingStatus'];const csv=[cols.join(','),...currentRows.map(r=>cols.map(k=>`"${String(r[k]??'').replace(/"/g,'""')}"`).join(','))].join('\r\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='hall-bookings.csv';a.click();URL.revokeObjectURL(a.href);});
loadAll();
