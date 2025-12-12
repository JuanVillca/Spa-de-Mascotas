
function login(){
  if(document.getElementById('user').value==='admin' &&
     document.getElementById('pass').value==='123'){
    document.getElementById('login').style.display='none';
    document.getElementById('app').style.display='block';
  } else alert('Datos incorrectos');
}
function logout(){location.reload();}
function show(s){
  document.querySelectorAll('.mod').forEach(m=>m.style.display='none');
  document.getElementById(s).style.display='block';
}
function registrar(){
  document.getElementById('reg-out').innerText='Registrado correctamente.';
}
function agendar(){
  document.getElementById('ag-out').innerText='Agenda guardada.';
}
let productos=[{nombre:'Baño',precio:20},{nombre:'Comida',precio:10},{nombre:'Juguete',precio:5}];
let carrito=[];
window.onload=()=>{
  let cont=document.getElementById('items');
  productos.forEach((p,i)=>{
    let d=document.createElement('div');
    d.innerHTML=p.nombre+'<br>$'+p.precio+'<br><button onclick="comprar('+i+')">Comprar</button>';
    cont.appendChild(d);
  });
};
function comprar(i){
  carrito.push(productos[i]);
  renderCarrito();
}
function renderCarrito(){
  let ul=document.getElementById('carrito'); ul.innerHTML='';
  let total=0;
  carrito.forEach(p=>{ total+=p.precio; let li=document.createElement('li'); li.innerText=p.nombre+' $'+p.precio; ul.appendChild(li); });
  document.getElementById('total').innerText='Total: $'+total;
}
