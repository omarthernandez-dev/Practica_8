/* Los Tuchos Baguettes · interacciones (Vanilla JS) */
(function () {
  'use strict';

  /* ---------- DATOS DEL MENÚ (precios en MXN) ---------- */
  const proteinas = [
    ['Arrachera', 75], ['Pollo', 75], ['Jamón', 75], ['Salami', 75], ['Chorizo', 75],
    ['Panela', 75], ['Champiñón', 75], ['Camarón', 95], ['Carnes Frías', 99], ['Carnes Rojas', 99]
  ];
  const MENU = [
    { id: 'baguettes', nombre: 'Baguettes', items: proteinas },
    { id: 'papas', nombre: 'Papas rellenas', items: proteinas },
    { id: 'wraps', nombre: 'Wraps', items: proteinas },
    { id: 'sandwiches', nombre: 'Sándwiches', items: [['California', 79], ['Club Sándwich', 79]] },
    { id: 'ensaladas', nombre: 'Ensaladas', items: [['Proteína', 75], ['Camarón', 95]] },
    { id: 'hamburguesas', nombre: 'Hamburguesas', items: [
      ['Res Chica', 49], ['Res Grande', 65], ['Res Doble', 79], ['Pollo Chica', 49], ['Pollo Grande', 65],
      ['Camarón Chica', 68], ['Camarón Grande', 79], ['Papas Francesa Chica', 20]
    ] },
    { id: 'extras', nombre: 'Guarniciones y extras', items: [
      ['Papas a la francesa CH', 30], ['Papas a la francesa GDE', 40], ['Papas Gajo', 40],
      ['Ingrediente extra', 25], ['Camarón extra', 35],
      ['Aderezo extra', 5, ['Chipotle', 'Cilantro', 'Champiñón', 'Ajo', 'Balsámico', 'Árbol', 'Jalapeño', 'Mil Islas', 'Ajonjolí']]
    ] },
    { id: 'bebidas', nombre: 'Bebidas', subgrupos: [
      { titulo: 'Aguas frescas', items: [['Chica 1/2 L', 23], ['Grande 1 L', 39]],
        sabores: ['Fresa', 'Piña', 'Guayaba', 'Melón', 'Uva', 'Frambuesa', 'Zarzamora', 'Limón', 'Hierbabuena'] },
      { titulo: 'Smoothies', items: [['1/2 L', 45]],
        sabores: ['Fresa', 'Zarzamora', 'Frambuesa', 'Plátano', 'Mango', 'Mora Azul', 'Frutos Rojos'] },
      { titulo: 'Frapuchinos', items: [['1/2 L', 45]], sabores: ['Vainilla', 'Moka', 'Galleta Oreo'] },
      { titulo: 'Piñada', items: [['1/2 L', 45]] },
      { titulo: 'Refrescos', items: [['Refrescos Línea Coca-Cola', 23, null, '1/2 L']] }
    ] }
  ];

  const $ = (s, c = document) => c.querySelector(s);
  const mxn = n => `<span class="price">$${n} <small>MXN</small></span>`;

  function itemHTML([nombre, precio, variedades, presentacion]) {
    const sub = presentacion ? `<span class="sub">${presentacion}</span>` : '';
    const chips = variedades ? `<div class="flavors" aria-label="Variedades de aderezo">${variedades.map(v => `<span>${v}</span>`).join('')}</div>` : '';
    const el = `<div class="item"><span class="name">${nombre}${sub}</span>${mxn(precio)}</div>`;
    // Los ítems con variedades ocupan una fila completa para mostrar sus chips
    return variedades
      ? `<div class="item" style="grid-column:1/-1;flex-wrap:wrap"><span class="name">${nombre}</span>${mxn(precio)}${chips.replace('class="flavors"', 'class="flavors" style="flex-basis:100%"')}</div>`
      : el;
  }

  function groupHTML(cat) {
    let body;
    if (cat.subgrupos) {
      body = cat.subgrupos.map(g => `
        <h4>${g.titulo}</h4>
        <div class="items">${g.items.map(itemHTML).join('')}</div>
        ${g.sabores ? `<p class="note">Sabores:</p><div class="flavors">${g.sabores.map(s => `<span>${s}</span>`).join('')}</div>` : ''}`).join('');
    } else {
      body = `<div class="items">${cat.items.map(itemHTML).join('')}</div>`;
    }
    return `<section class="menu-group" aria-label="${cat.nombre}"><h3>${cat.nombre}</h3>${body}</section>`;
  }

  /* ---------- PESTAÑAS DEL MENÚ ---------- */
  const tabs = $('#menu-tabs'), panel = $('#menu-panel');
  const categorias = [{ id: 'todos', nombre: 'Todos' }, ...MENU];

  tabs.innerHTML = categorias.map((c, i) =>
    `<button type="button" role="tab" class="tab" id="tab-${c.id}" data-cat="${c.id}" aria-selected="${i === 0}" aria-controls="menu-panel" tabindex="${i === 0 ? 0 : -1}">${c.nombre}</button>`).join('');

  function showCategory(id) {
    tabs.querySelectorAll('.tab').forEach(t => {
      const on = t.dataset.cat === id;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', 'tab-' + id);
    const lista = id === 'todos' ? MENU : MENU.filter(c => c.id === id);
    panel.innerHTML = lista.map(groupHTML).join('');
  }
  tabs.addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) showCategory(b.dataset.cat); });
  tabs.addEventListener('keydown', e => {
    const all = [...tabs.querySelectorAll('.tab')];
    const i = all.indexOf(document.activeElement);
    if (i < 0) return;
    let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % all.length;
    if (e.key === 'ArrowLeft') n = (i - 1 + all.length) % all.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = all.length - 1;
    if (n !== null) { e.preventDefault(); all[n].focus(); showCategory(all[n].dataset.cat); }
  });
  showCategory('todos');

  /* ---------- MENÚ HAMBURGUESA ---------- */
  const toggle = $('#menu-toggle'), mobile = $('#mobile-menu');
  function setMenu(open) {
    mobile.classList.toggle('hidden', !open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
  }
  toggle.addEventListener('click', () => setMenu(mobile.classList.contains('hidden')));
  mobile.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width:1024px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  /* ---------- APARICIÓN AL DESPLAZAR ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
    }), { threshold: 0.08 });
    reveals.forEach(r => io.observe(r));
  } else reveals.forEach(r => r.classList.add('visible'));

  /* ---------- VOLVER ARRIBA ---------- */
  const top = $('#to-top');
  window.addEventListener('scroll', () => { top.hidden = window.scrollY < 600; }, { passive: true });
  top.addEventListener('click', () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- FORMULARIO ---------- */
  const form = $('#order-form'), confirmBox = $('#confirm');
  const fields = {
    nombre: v => v.trim().length >= 2 ? '' : 'Escribe tu nombre.',
    telefono: v => {
      // Acepta espacios, guiones, paréntesis y prefijo +52 / 52
      const limpio = v.replace(/[\s\-().]/g, '').replace(/^(\+52|52)/, '');
      return /^\d{10}$/.test(limpio) ? '' : 'Escribe un teléfono mexicano de 10 dígitos (ej. 33 1234 5678).';
    },
    servicio: v => v ? '' : 'Selecciona el tipo de servicio.',
    mensaje: v => v.trim().length >= 3 ? '' : 'Escribe el platillo o tu mensaje.'
  };

  function validate(name) {
    const input = form.elements[name], msg = fields[name](input.value);
    $('#err-' + name).textContent = msg;
    input.classList.toggle('invalid', !!msg);
    input.setAttribute('aria-invalid', !!msg);
    return !msg;
  }
  Object.keys(fields).forEach(n => {
    form.elements[n].addEventListener('blur', () => validate(n));
    form.elements[n].addEventListener('input', () => { if (form.elements[n].classList.contains('invalid')) validate(n); });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const results = Object.keys(fields).map(validate);
    if (results.includes(false)) {
      const first = Object.keys(fields).find(n => form.elements[n].classList.contains('invalid'));
      form.elements[first].focus();
      return;
    }
    // Sin backend: aquí se integraría un servidor o servicio de pedidos.
    $('#confirm-title').textContent = `¡Gracias, ${form.elements.nombre.value.trim()}!`;
    form.classList.add('hidden');
    confirmBox.classList.remove('hidden');
    confirmBox.focus();
  });

  $('#new-request').addEventListener('click', () => {
    form.reset();
    Object.keys(fields).forEach(n => { $('#err-' + n).textContent = ''; form.elements[n].classList.remove('invalid'); form.elements[n].removeAttribute('aria-invalid'); });
    confirmBox.classList.add('hidden');
    form.classList.remove('hidden');
    form.elements.nombre.focus();
  });
})();
