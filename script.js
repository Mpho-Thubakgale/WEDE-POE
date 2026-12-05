document.addEventListener('DOMContentLoaded', () => {
  const enquiryForm = document.getElementById('enquiryForm');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', function(e) {
      e.preventDefault();
      document.querySelectorAll('.error').forEach(el => el.textContent = '');
      let isValid = true;
      const name = document.getElementById('enquiryName').value.trim();
      const email = document.getElementById('enquiryEmail').value.trim();
      const phone = document.getElementById('enquiryPhone').value.trim();
      const type = document.getElementById('enquiryType').value;
      const message = document.getElementById('enquiryMessage').value.trim();
      if (name.length < 3) { document.getElementById('enquiryNameError').textContent = 'Name must be at least 3 characters.'; isValid = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById('enquiryEmailError').textContent = 'Enter a valid email.'; isValid = false; }
      if (!/^(\+27|0)[0-9]{9}$/.test(phone)) { document.getElementById('enquiryPhoneError').textContent = 'Enter valid SA number: 0821234567'; isValid = false; }
      if (!type) { document.getElementById('enquiryTypeError').textContent = 'Please select a product.'; isValid = false; }
      if (message.length < 20) { document.getElementById('enquiryMessageError').textContent = 'Message must be 20+ characters.'; isValid = false; }
      if (!isValid) return;
      document.getElementById('formStatus').textContent = 'Sending... please wait.';
      fetch('https://jsonplaceholder.typicode.com/posts', { method: 'POST', body: JSON.stringify({name,email,phone,type,message}), headers: {'Content-type':'application/json'} })
      .then(r => r.json())
      .then(() => {
        const prices = {
          chocolate: 'From R350 - Available: Order 2 days ahead. Collection at Soshanguve store.',
          vanilla: 'From R320 - Available: Order 2 days ahead.',
          redvelvet: 'From R380 - Available: Order 2 days ahead. Most popular!',
          bulk: 'Bulk Bread: R18/loaf for 50+ loaves - Available Mon-Fri. We will call you to confirm.'
        };
        const box = document.getElementById('enquiryResponse');
        box.style.display = 'block';
        box.innerHTML = `<h3>Thank you, ${name}!</h3><p><strong>Order:</strong> ${type}</p><p><strong>Cost / Availability:</strong> ${prices[type]}</p><p>We will reply to ${email} within 24 hours.</p>`;
        document.getElementById('formStatus').textContent = 'Enquiry submitted successfully!';
        enquiryForm.reset();
      })
      .catch(() => { document.getElementById('formStatus').textContent = 'Error submitting. Please try again.'; });
    });
  }
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const type = document.getElementById('messageType').value;
      const msg = document.getElementById('contactMessage').value.trim();
      if (name.length < 3 || !email.includes('@') || !type || msg.length < 20) {
        document.getElementById('contactStatus').textContent = 'Please fill all fields correctly. Message must be 20+ characters.';
        return;
      }
      const subject = encodeURIComponent(`${type} - Message from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nType: ${type}\n\nMessage:\n${msg}`);
      window.location.href = `mailto:info@kasieats.co.za?subject=${subject}&body=${body}`;
      document.getElementById('contactStatus').textContent = 'Opening your email app to send the message...';
    });
  }
});
