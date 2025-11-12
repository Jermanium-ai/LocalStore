// Simple admin dashboard (client-side, localStorage)
(function(){
  const defaultAdmin = { user: 'admin', pass: 'admin123' };
  if (!localStorage.getItem('adminCreds')) localStorage.setItem('adminCreds', JSON.stringify(defaultAdmin));

  const adminLoginSection = document.getElementById('adminLoginSection');
  const adminPanel = document.getElementById('adminPanel');
  const adminForm = document.getElementById('adminLoginForm');
  const logoutAdmin = document.getElementById('logoutAdmin');
  const mainThemeToggle = document.getElementById('mainThemeToggle');
  const toggleAdminPass = document.getElementById('toggleAdminPass');

  const tabs = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab');

  const productForm = document.getElementById('productForm');
  const productList = document.getElementById('productList');
  const exportProducts = document.getElementById('exportProducts');

  const customerList = document.getElementById('customerList');
  const exportCustomers = document.getElementById('exportCustomers');

  const orderList = document.getElementById('orderList');
  const exportOrders = document.getElementById('exportOrders');

  // helpers
  function getArr(key){try{return JSON.parse(localStorage.getItem(key) || '[]')}catch(e){return []}}
  function saveArr(key,a){localStorage.setItem(key, JSON.stringify(a || []))}
  function csvFromArray(headers, rows){
    const escape = v => '"'+String(v).replace(/"/g,'""')+'"';
    return [headers.map(escape).join(','), ...rows.map(r=>headers.map(h=>escape(r[h]||'')).join(','))].join('\n');
  }

  function showProducts(){
    const products = getArr('products');
    productList.innerHTML = '';
    products.forEach(p=>{
      const d = document.createElement('div'); d.className='item';
      d.innerHTML = `<div class="meta"><img src="${p.image||''}" alt=""><div><strong>${p.name}</strong><div>₹${p.price}</div></div></div><div><button class="edit" data-id="${p.id}">Edit</button> <button class="del" data-id="${p.id}">Delete</button></div>`;
      productList.appendChild(d);
    });
    productList.querySelectorAll('.del').forEach(b=>b.addEventListener('click',e=>{const id=e.target.dataset.id; let arr=getArr('products'); arr=arr.filter(x=>String(x.id)!==String(id)); saveArr('products',arr); showProducts();}));
    productList.querySelectorAll('.edit').forEach(b=>b.addEventListener('click',e=>{const id=e.target.dataset.id;const arr=getArr('products');const p=arr.find(x=>String(x.id)===String(id)); if(p){document.getElementById('prodName').value=p.name;document.getElementById('prodPrice').value=p.price;document.getElementById('prodImage').value=p.image;document.getElementById('productForm').dataset.editId=id}}));
  }

  function showCustomers(){const c=getArr('customers');customerList.innerHTML='';c.forEach(x=>{const d=document.createElement('div');d.className='item';d.innerHTML=`<div><strong>${x.name||'(no name)'}</strong><div>${x.email}</div><div>${x.phone||''}</div></div>`;customerList.appendChild(d);});}

  function showOrders(){const o=getArr('orders');orderList.innerHTML='';o.forEach(x=>{const d=document.createElement('div');d.className='item';d.innerHTML=`<div><strong>${x.name||x.email||'(guest)'}</strong><div>${x.phone||''}</div><div>${x.createdAt}</div><div>Total: ₹${x.total}</div></div><div><button class="view" data-id="${x.createdAt}">View</button></div>`;orderList.appendChild(d);});}

  // admin login
  adminForm.addEventListener('submit', (ev)=>{
    ev.preventDefault(); const u=document.getElementById('adminUser').value; const p=document.getElementById('adminPass').value; const creds=JSON.parse(localStorage.getItem('adminCreds')||'{}');
    if(u===creds.user && p===creds.pass){
      adminLoginSection.style.display='none'; adminPanel.style.display='block'; logoutAdmin.style.display='inline-block'; showProducts(); showCustomers(); showOrders();
    } else { alert('Invalid admin credentials'); }
  });

  logoutAdmin.addEventListener('click', ()=>{ adminLoginSection.style.display='block'; adminPanel.style.display='none'; });

  // Dark mode toggle wiring (reuse site toggle)
  if (mainThemeToggle) {
    mainThemeToggle.addEventListener('click', ()=>{
      const isDark = document.documentElement.classList.toggle('dark-mode');
      localStorage.setItem('darkMode', isDark);
      mainThemeToggle.innerHTML = isDark ? '☀️' : '🌙';
    });
    // initialize state
    if (localStorage.getItem('darkMode') === 'true') { document.documentElement.classList.add('dark-mode'); mainThemeToggle.innerHTML = '☀️'; }
  }

  // Password show/hide
  if (toggleAdminPass) {
    toggleAdminPass.addEventListener('click', ()=>{
      const input = document.getElementById('adminPass');
      const icon = toggleAdminPass.querySelector('i');
      if (input.type === 'password') { input.type = 'text'; icon.classList.remove('fa-eye'); icon.classList.add('fa-eye-slash'); toggleAdminPass.title = 'Hide password'; }
      else { input.type = 'password'; icon.classList.remove('fa-eye-slash'); icon.classList.add('fa-eye'); toggleAdminPass.title = 'Show password'; }
    });
  }

  // tabs
  tabs.forEach(b=>b.addEventListener('click', (e)=>{ tabs.forEach(x=>x.classList.remove('active')); e.currentTarget.classList.add('active'); const tab=e.currentTarget.dataset.tab; tabContents.forEach(c=>c.id===tab?c.classList.add('active'):c.classList.remove('active'))}))

  // product add/update
  productForm.addEventListener('submit',(ev)=>{
    ev.preventDefault(); const name=document.getElementById('prodName').value; const price=parseFloat(document.getElementById('prodPrice').value)||0; const image=document.getElementById('prodImage').value; const editId=productForm.dataset.editId;
    const products=getArr('products');
    if(editId){ const idx=products.findIndex(x=>String(x.id)===String(editId)); if(idx>-1){products[idx].name=name;products[idx].price=price;products[idx].image=image; delete productForm.dataset.editId;} }
    else { products.push({ id: Date.now()+Math.random(), name, price, image }); }
    saveArr('products',products); showProducts(); productForm.reset();
  });

  exportProducts.addEventListener('click', ()=>{
    const products=getArr('products'); if(!products.length){alert('No products to export');return;} const headers=['id','name','price','image']; const csv=csvFromArray(headers,products); downloadCSV(csv,'products.csv');
  });

  exportCustomers.addEventListener('click', ()=>{
    const customers=getArr('customers'); if(!customers.length){alert('No customers');return;} const headers=['name','email','phone','createdAt','updatedAt']; const csv=csvFromArray(headers,customers); downloadCSV(csv,'customers.csv');
  });

  exportOrders.addEventListener('click', ()=>{
    const orders=getArr('orders'); if(!orders.length){alert('No orders');return;} const rows=orders.map(o=>({name:o.name,email:o.email,phone:o.phone,total:o.total,createdAt:o.createdAt,items:JSON.stringify(o.items)})); const headers=['name','email','phone','total','createdAt','items']; const csv=csvFromArray(headers,rows); downloadCSV(csv,'orders.csv');
  });

  function downloadCSV(text, filename){ const blob=new Blob([text],{type:'text/csv;charset=utf-8;'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=filename; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url); }

  // initial render
  showProducts(); showCustomers(); showOrders();

  // Listen for storage changes (live updates from other windows/pages)
  window.addEventListener('storage', (e) => {
    if (e.key === 'orders') {
      showOrders();
      // briefly highlight orders tab
      const ordersTab = document.querySelector('.tab-btn[data-tab="orders"]');
      if (ordersTab) {
        ordersTab.classList.add('active');
        setTimeout(()=>ordersTab.classList.remove('active'), 1200);
      }
    }
    if (e.key === 'customers') {
      showCustomers();
    }
    if (e.key === 'products') {
      showProducts();
    }
  });
})();