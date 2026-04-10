
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    themeToggle.textContent = document.body.classList.contains('dark') ? 'Light Theme' : 'Dark Theme';
});

const products = [
    { name: 'Espresso', description: 'Strong' },
    { name: 'Cappuccino', description: 'Creamy and frothy' },
    { name: 'Latte', description: ' milky' },
    { name: 'Americano', description: 'Simple and classic' }
];

const productsContainer = document.getElementById('products');
/*function order(){
const ordbtn=document.createElement("li");
ordbtn.innerHTML="";
ordbtn.appendChild(order-id);


} */


products.forEach(product => {
    const productDiv = document.createElement('div');
    productDiv.className = 'product';
    productDiv.innerHTML = `
        <h3>${product.name}</h3>
        <p>${product.description}</p>
    `;
    productsContainer.appendChild(productDiv);
});


const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    
  
    nameError.textContent = '';
    emailError.textContent = '';
    if (nameInput.value === '') {
        nameError.textContent = 'Name is required';
        valid = false;
    }
    
   
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value === '') {
        emailError.textContent = 'Email is required';
        valid = false;
    } else if (!emailRegex.test(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email';
        valid = false;
    }
    
    if (valid) {
        alert('Form submitted successfully!');
        form.reset();
    }
});