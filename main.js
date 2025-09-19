function loadProducts(){
  axios.get('https://fakestoreapi.com/products')
.then(res => {
    $('.productContainer').empty();
  for(let el of res.data){      
      $('.productContainer').append(`<div class="product">
              <h4>${el.title}</h4>

              <div class="picture">
                  <img src="${el.image}">
              </div>
              
              <p class='price'>${el.price}$</p>
              <div class='btnContainer'>
                  <button class='addToCart' id="${el.id}" >Add to cart</button>
              </div>
          </div>`)

  }
})
}

loadProducts();

let cart = JSON.parse(localStorage.getItem('cart')) || [];
$('.cartCount').text(cart.length);

$('.wrap').on('click', '.addToCart', function(e){
  let id = e.target.id;
 axios.get(`https://fakestoreapi.com/products/${id}`)
 .then(res => {
     console.log(res.data);
     cart.push(res.data);
     localStorage.setItem('cart', JSON.stringify(cart));
    $('.cartCount').text(cart.length);
    showMessage('Товар додано в корзину');
 })
})



$('.cart').click(()=>{
  $('.cartPopup').css('transform', 'translateX(0)');
  getLocalStorageList();
})

$('#xmark').click(()=>{
  $('.cartPopup').css('transform', 'translateX(100%)');
   $('.cartMain').empty()
})

// ***загальна сума
function getLocalStorageList() {
  let list = JSON.parse(localStorage.getItem('cart')) || [];
  $('.cartMain').empty();
  let total = 0;

  for (let el of list) {
    $('.cartMain').append(`
      <div class="cartItem">
        <p>${el.title}</p>
        <p>${el.price}$</p>
      </div>
    `);
    total += el.price;
  }

  $('#totalPrice').text(total.toFixed(2));
}


// ***Загальна сума
function loadOptionUnique(){
   
  axios.get('https://fakestoreapi.com/products/categories')
  .then(res => {
    
      for(let el of res.data){
          $('#category').append(`<option value="${el}">${el}</option>`)
      }
   
  })
}

loadOptionUnique();




function getProductByCategory(){
  let category = $('#category').val();
  axios.get(`https://fakestoreapi.com/products/category/${category}`)
  .then(res => {
      console.log(res.data);
      $('.productContainer').empty();


      if(category === 'all'){
          loadProducts();
          $('.close').css('display', 'none');
          return
      }
      for(let el of res.data){
          $('.productContainer').append(`<div class="product">
                  <h4>${el.title}</h4>
  
                  <div class="picture">
                      <img src="${el.image}">
                  </div>
                  
                  <p class='price'>${el.price}$</p>
                  <div class='btnContainer'>
                      <button class='addToCart' id="${el.id}" >Add to cart</button>
                  </div>
  
  
              </div>`)
      }
  })
}


$('#category').change(()=>{
  $('.close').css('display', 'block');
  getProductByCategory();
})  


$('.close').click(()=>{
  $('.close').css('display', 'none');
  loadProducts();
  $('#category').val('all');
})


$('.Chat-circle').click(()=>{
  $('.ChatWindow').css('display', 'flex');
})



 
let chatVisible = false;
$('.Chat-circle').click(() => {
  chatVisible = !chatVisible;
  if (chatVisible) {
    $('.ChatWindow').css('display', 'flex');
  } else {
    $('.ChatWindow').css('display', 'none');
  }
});

 
$('.ChatWindow button').click(() => {
  sendMessage();
});


$('.ChatWindow input').keypress(function (e) {
  if (e.which === 13) {
    sendMessage();
  }
});

 


function sendMessage() {
  const input = $('.ChatWindow input');
  const message = input.val().trim();
  if (message === '') return;

  const messageDiv = $('<div class="chatMessage"></div>').text(message);
  $('.chatMessages').append(messageDiv);
  input.val('');

  // скролимо до останнього повідомлення
  const messages = $('.chatMessages');
  messages.scrollTop(messages[0].scrollHeight);
}
//повідомлення

function showMessage(text) {
  $('body').append(`<div class="msg">${text}</div>`);
  setTimeout(() => $('.msg').fadeOut(300, function () { $(this).remove(); }), 1500);
}

 
 
 
//повідомлення



//видалення товару з корзини

 
function getLocalStorageList() {
  let list = JSON.parse(localStorage.getItem('cart')) || [];
  $('.cartMain').empty();
  let total = 0;

  // Підрахунок кількості однакових товарів
  let counts = {};

  for (let item of list) {
    counts[item.id] = counts[item.id] ? counts[item.id] + 1 : 1;
  }

  // Вивід унікальних товарів з кількістю
  let uniqueItems = [];
  let uniqueIds = new Set();

  for (let item of list) {
    if (!uniqueIds.has(item.id)) {
      uniqueItems.push(item);
      uniqueIds.add(item.id);
    }
  }

  for (let el of uniqueItems) {
    let count = counts[el.id];
    $('.cartMain').append(`
      <div class="cartItem">
        <p class="title">${el.title} ${count > 1 ? `(x${count})` : ''}</p>
        <p class="price">${(el.price * count).toFixed(2)}$</p>
        <button class="removeFromCart" data-id="${el.id}">Видалити</button>
      </div>
    `);
    total += el.price * count;
  }

  $('#totalPrice').text(total.toFixed(2));
}

$('.cartMain').on('click', '.removeFromCart', function () {
  let id = $(this).data('id');
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  cart = cart.filter(item => item.id != id);

  localStorage.setItem('cart', JSON.stringify(cart));
  $('.cartCount').text(cart.length);
  getLocalStorageList();
});

// видалення



