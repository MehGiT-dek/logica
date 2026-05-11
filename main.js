function getJsonCookie(cookieName) {
    const allCookies = document.cookie.split('; ');

    const targetCookie = allCookies.find(row => row.startsWith(cookieName + '='));

    if (targetCookie) {
        const encodedData = targetCookie.split('=')[1];
        return JSON.parse(decodeURIComponent(encodedData));
    }
    return null;
}

// 2. Універсальна функція для збереження будь-яких даних (масивів/об'єктів) у Cookie
function saveJsonCookie(cookieName, data, seconds) {
  const jsonString = JSON.stringify(data);
  const safeString = encodeURIComponent(jsonString);
  document.cookie = `${cookieName}=${safeString}; max-age=${seconds}; path=/`;
}

document.addEventListener('DOMContentLoaded', function () {
    // Тут виконуємо завдання
 const wishForm = document.querySelector('#wish-form');
 const wishNameInput = document.querySelector('#wish-name');
 const wishLinkInput = document.querySelector('#wish-link');
 const wishPriceInput = document.querySelector('#wish-price');
 const wishListContainer = document.querySelector('#wish-list-container');
 let wishes = [];
function renderWishes() {
   wishListContainer.innerHTML = '';

    for (let i = 0; i < wishes.length; i += 1) {
      let wish = wishes[i];
      const wishHTML = `
            <div class="wish-item">
                <h3>${wish.name}</h3>
                  ${wish.price && `<p>${wish.price} грн</p>`}
                  ${wish.link && `<a class="shop-btn"  target="_blank" href="${wish.link}">До магазину</a>`}
            </div>`;
      wishListContainer.innerHTML += wishHTML;
    }
  }
        wishesCookie = getJsonCookie('wishList');
        if (wishesCookie){
            wishes = wishesCookie;
            renderWishes();
        }
 wishForm.addEventListener ('submit', function(event) {
     event.preventDefault()
     console.log ('Відправка . .')
     const newWish = { name:  wishNameInput.value, link: wishLinkInput.value, price: wishPriceInput.value };
     wishes.push(newWish) 
     console.log(wishes)
     renderWishes()
     saveJsonCookie('wishList', wishes, 2592000)
     wishForm.reset()
 });
 
 });
 
