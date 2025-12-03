// Sample menu dataset
    const MENU = [
      {id:1,cat:'NonVeg',sub:'Starters',name:'Chicken 65',desc:'Crispy spicy chicken nuggets',price:220,img:'https://sinfullyspicy.com/wp-content/uploads/2021/10/1200-by-1200-images.jpg'},
      {id:2,cat:'NonVeg',sub:'Starters',name:'Tandoori Chicken',desc:'Smoky tandoor roasted drumsticks',price:320,img:'https://static01.nyt.com/images/2024/05/16/multimedia/fs-tandoori-chicken-hmjq/fs-tandoori-chicken-hmjq-mediumSquareAt3X.jpg'},
      {id:3,cat:'NonVeg',sub:'Chicken Burgers',name:'Classic Chicken Burger',desc:'Lettuce, tomato, cheese & mayo',price:180,img:'https://images.unsplash.com/photo-1550317138-10000687a72b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=3'},
      {id:4,cat:'Veg',sub:'Starters',name:'Paneer Tikka',desc:'Marinated cottage cheese cubes',price:210,img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGNzR3LXBSLJDNCkmtqQ_YFBR9dC1SrwTtLtKswj_tMuyxs_BnQZ7ON9nYaghHhwyKASYzQLw5X3xb3G1sMH6yqZ6HfGi-WVuc6TtOtQ&s=10'},
      {id:5,cat:'Veg',sub:'Fries',name:'Masala Fries',desc:'Crispy fries with masala dust',price:120,img:'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=5'},
      {id:6,cat:'Beverages',sub:'Cold',name:'Iced Lemon Tea',desc:'Refreshing lemon iced tea',price:80,img:'https://teacultureoftheworld.com/cdn/shop/files/Image1.jpg?crop=center&height=1200&v=1699359685&width=1200'},
      {id:7,cat:'Veg',sub:'Momos',name:'Veg Momos',desc:'Steamed dumplings with chutney',price:150,img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiXKl-B1Hapunl603ibqxl2CYx6y3T7PLw98F4r6VgBQsyaKFG2QtT7B7zM08qpjOalhIV2m2HYTO13zL5EwLPniUBhFvfHCxbzjUihNuv&s=10'},
      {id:8,cat:'NonVeg',sub:'Chicken Momos',name:'Chicken Momos',desc:'Juicy chicken momos',price:160,img:'https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=8'},
      {id:9,cat:'Veg',sub:'Toast',name:'Cheese Toast',desc:'Toasted bread with melted cheese',price:90,img:'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=9'},
      {id:10,cat:'Beverages',sub:'Hot',name:'Masala Chai',desc:'Spiced Indian tea',price:40,img:'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTuGEH0az5jkOIyA7K_lbA45CrxbC1t2NWzSLsxTqFJ_yhrP5IAemWqSOame13qD7aUNdAwIbiIbO1xc0W9jtm-3ryjXONmLJuajufT9ZCBq5bhRSX9ojMGgw&usqp=CAc'}
    ];

    // state
    let state={
      category:'All',  query:'', cart:{}
    }

    const menuGrid = document.getElementById('menuGrid');
    const categoryButtons = document.getElementById('categoryButtons');
    
    const menuTitle = document.getElementById('menuTitle');
    const countEl = document.getElementById('count');
    const cartCount = document.getElementById('cartCount');
    const modalBack = document.getElementById('modalBack');
    const cartList = document.getElementById('cartList');
    const cartTotal = document.getElementById('cartTotal');

    // build category set
    const categories = ['All', ...Array.from(new Set(MENU.map(m=>m.cat)))];

    function init(){
      // top category buttons
      categories.forEach(cat=>{
        const b = document.createElement('button');
        b.className='cat-btn'+(cat==='All'? ' active':'');
        b.textContent=cat;
        b.onclick = ()=>{ selectCategory(cat); document.querySelectorAll('.cat-btn').forEach(x=>x.classList.remove('active')); b.classList.add('active'); }
        categoryButtons.appendChild(b);
      });

      

      document.getElementById('search').addEventListener('input', e=>{ state.query = e.target.value.trim().toLowerCase(); render(); });

      document.getElementById('openCartBtn').addEventListener('click', ()=>{ openCart(); });
      document.getElementById('closeCart').addEventListener('click', ()=>{ closeCart(); });
      document.getElementById('placeOrder').addEventListener('click', ()=>{ placeOrder(); });

      render();
      updateCartUI();
    }

    function selectCategory(cat){ state.category = cat; state.subcategory = null; menuTitle.textContent = cat==='All' ? 'All Items' : cat; render(); }

    function filterMenu(){
      return MENU.filter(item=>{
        if(state.category !== 'All' && item.cat !== state.category) return false;
        if(state.subcategory && item.sub !== state.subcategory) return false;
        if(state.query){ const q = state.query; if(!(item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q))) return false; }
        return true;
      });
    }

    function render(){
      const items = filterMenu();
      menuGrid.innerHTML='';
      countEl.textContent = items.length;
      if(items.length===0){ menuGrid.innerHTML='<div style="grid-column:1/-1;padding:24px;background:#fff;border-radius:12px;border:1px solid #f2f2f4">No items found.</div>'; return; }

      items.forEach(it=>{
        const el = document.createElement('article'); el.className='item';
        el.innerHTML = `
          <img src="${it.img}" alt="${it.name}" loading="lazy" />
          <div class="meta">
            <h4>${it.name}</h4>
            <div class="desc">${it.desc}</div>
            <div class="price-row">
              <div class="price">₹${it.price}</div>
              <div class="add-row">
                <div class="qty" data-id="${it.id}">
                  <button class="dec">-</button>
                  <span class="num">${(state.cart[it.id]||0)}</span>
                  <button class="inc">+</button>
                </div>
                <button class="add-btn" data-id="${it.id}">Add</button>
              </div>
            </div>
          </div>
        `;
        menuGrid.appendChild(el);
      });

      // attach listeners for qty and add
      document.querySelectorAll('.qty').forEach(q=>{
        const id = q.dataset.id;
        q.querySelector('.inc').onclick = ()=>{ changeQty(id, 1); q.querySelector('.num').textContent = state.cart[id]||0; };
        q.querySelector('.dec').onclick = ()=>{ changeQty(id, -1); q.querySelector('.num').textContent = state.cart[id]||0; };
      });
      document.querySelectorAll('.add-btn').forEach(b=>{ b.onclick = ()=>{ const id=b.dataset.id; changeQty(id, 1); render(); updateCartUI(); }; });
    }

    function changeQty(id, delta){ id = Number(id); const item = MENU.find(m=>m.id===id); if(!item) return; state.cart[id] = Math.max(0, (state.cart[id]||0) + delta); if(state.cart[id]===0) delete state.cart[id]; updateCartUI(); }

    function updateCartUI(){ const items = Object.keys(state.cart); cartCount.textContent = items.length; // update inline numbers
      document.querySelectorAll('.qty').forEach(q=>{ const id = Number(q.dataset.id); const n = state.cart[id]||0; q.querySelector('.num').textContent = n; });
    }

    function openCart(){ modalBack.style.display='flex'; renderCart(); }
    function closeCart(){ modalBack.style.display='none'; }

    function renderCart(){ cartList.innerHTML=''; const ids = Object.keys(state.cart).map(Number); if(ids.length===0){ cartList.textContent='No items yet.'; cartTotal.textContent='₹0'; return; }
      let total=0;
      ids.forEach(id=>{
        const qty = state.cart[id]; const item = MENU.find(m=>m.id===id);
        const row = document.createElement('div'); row.className='cart-item';
        row.innerHTML = `<div style="flex:1"><strong>${item.name}</strong><div style="font-size:13px;color:var(--muted)">₹${item.price} × ${qty} = ₹${item.price*qty}</div></div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
            <div style="display:flex;gap:6px">
              <button data-id="${id}" class="cart-dec">-</button>
              <div style="min-width:30px;text-align:center">${qty}</div>
              <button data-id="${id}" class="cart-inc">+</button>
            </div>
            <button data-id="${id}" class="cart-remove" style="background:transparent;border:0;color:var(--muted);font-size:12px;cursor:pointer">Remove</button>
          </div>
        `;
        cartList.appendChild(row);
        total += item.price * qty;
      });
      cartTotal.textContent = '₹'+total;

      // attach cart buttons
      document.querySelectorAll('.cart-inc').forEach(b=>{ b.onclick = ()=>{ changeQty(Number(b.dataset.id),1); renderCart(); render(); }; });
      document.querySelectorAll('.cart-dec').forEach(b=>{ b.onclick = ()=>{ changeQty(Number(b.dataset.id),-1); renderCart(); render(); }; });
      document.querySelectorAll('.cart-remove').forEach(b=>{ b.onclick = ()=>{ delete state.cart[Number(b.dataset.id)]; renderCart(); render(); updateCartUI(); }; });
    }

    function placeOrder() {
  const ids = Object.keys(state.cart);
  if (ids.length === 0) return alert("No items in cart");

  const payload = {
    items: ids.map(id => ({
      id: Number(id),
      qty: state.cart[id]
    })),
    total: Object.keys(state.cart)
      .reduce((s, k) => s + (MENU.find(i => i.id === Number(k)).price * state.cart[k]), 0),
    date: new Date().toISOString()
  };

  fetch("/api/order", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  })
  .then(res => res.json())
  .then(data => {
    alert("Order placed successfully!");
    state.cart = {};
    renderCart();
    updateCartUI();
    closeCart();
  })
  .catch(err => {
    console.error("Order error:", err);
    alert("Error placing order");
  });
}

    

    // init on load
    init();