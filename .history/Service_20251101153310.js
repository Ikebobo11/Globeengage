let overlay = document.querySelector('#overlay');
let popupTitle = document.querySelector('#popupTitle');
let popupPrice = document.querySelector('#popupPrice');
let userLink = document.querySelector('#userLink');
let closeBtn = document.querySelector('#closeBtn');
let selectedPackage = null;

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', e => {
    let card = e.target.closest('.package');
    let name = card.dataset.name;
    let price = card.dataset.price;

    popupTitle.textContent = name;
    popupPrice.textContent = `Price: ₦${price}`;
    overlay.style.display = 'flex';
    selectedPackage = { name, price };
  });
});

closeBtn.addEventListener('click', () => {
  overlay.style.display = 'none';
  userLink.value = '';
});

document.querySelector('#paymentForm').addEventListener('submit', e => {
  e.preventDefault();
  let link = userLink.value.trim();

  if (!link) {
    alert('Please enter your promotion link.');
    return;
  }

  // 🔗 Replace this Paystack link with your real payment link
  let paystackUrl = 'https://paystack.com/pay/yourlinkhere';

  // Redirect user to Paystack
  window.location.href = `${paystackUrl}?amount=${selectedPackage.price}&package=${encodeURIComponent(selectedPackage.name)}&link=${encodeURIComponent(link)}`;
});
