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

    // Set minimum date to today for date picker
    document.getElementById('date').min = new Date().toISOString().split('T')[0];



    
    