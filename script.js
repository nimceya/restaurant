

const loginBtn =document.querySelector('.login-btn');
const loginOverlay = document.getElementsById('loginOverlay');
const closeLogin = document.getElementById('closeLogin');

loginBtn.addEventListener('click',()=>{
    loginOverlay.classList.add('active');
    document.body.style.overflow= 'hidden';
});

closeLogin.addEventListener('click',()=>{
    loginOverlay.classList.remove('active');
    document.body.style.overflow= '';
});

loginOverlay.addEventListener('click',(e)=>{
    if(e.target === loginOverlay){
        loginOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// form submition

document.querySelector('.login-form').addEventListener('submit',function(e){
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const password =document.getElementById('login-password').value;


    console.log('login attempt with:',{email,password});


alert('login submitted!(this is a demo)');
loginOverlay.classList.remove('active');

document.body.style.overflow = '';

this.reset();
});


     // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
          behavior: 'smooth'
        });
      });
    });

    // Form submission
    document.querySelector('.reservation-form form').addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for your reservation! We will contact you shortly to confirm.');
      this.reset();
    });

    // Newsletter form
    document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
      e.preventDefault();
      const email = this.querySelector('input').value;
      alert(`Thank you for subscribing with ${email}! You'll receive our newsletter soon.`);
      this.querySelector('input').value = '';
    });


    // Search form
    document.querySelector('.search-form').addEventListener('submit', function(e) {
      e.preventDefault();
      const query = this.querySelector('input').value;
      alert(`Searching for: ${query}`);
      this.querySelector('input').value = '';
    });
  

    // Set minimum date to today for date picker
    document.getElementById('date').min = new Date().toISOString().split('T')[0];


