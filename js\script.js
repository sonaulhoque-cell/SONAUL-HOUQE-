/**
 * SL ERECTORS - Website JavaScript Logic
 * Handles Mobile Menu, WhatsApp Messaging, Form Validation & Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = hamburger.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('active')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        } else {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = hamburger.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // 2. Dynamic Year in Footer
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 3. Contact Form Submission & WhatsApp Direct Send
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');

  const WHATSAPP_NUMBER = '919832526874';

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const service = document.getElementById('service').value;
      const message = document.getElementById('message').value.trim();

      if (!name || !phone || !message) {
        alert('Please fill in your Name, Phone Number, and Project details.');
        return;
      }

      // Show confirmation message
      if (formSuccess) {
        formSuccess.style.display = 'block';
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      // Reset form fields
      contactForm.reset();

      setTimeout(() => {
        if (formSuccess) {
          formSuccess.style.display = 'none';
        }
      }, 7000);
    });
  }

  // Handle direct "Send via WhatsApp" button
  if (sendWhatsAppBtn) {
    sendWhatsAppBtn.addEventListener('click', () => {
      const name = document.getElementById('name') ? document.getElementById('name').value.trim() : '';
      const phone = document.getElementById('phone') ? document.getElementById('phone').value.trim() : '';
      const service = document.getElementById('service') ? document.getElementById('service').value : 'General Enquiry';
      const message = document.getElementById('message') ? document.getElementById('message').value.trim() : '';

      let text = `Hello SL Erectors,%0A%0AI would like to enquire about your services:%0A- *Name*: ${encodeURIComponent(name || 'Interested Client')}%0A- *Contact Phone*: ${encodeURIComponent(phone || 'Not specified')}%0A- *Service Required*: ${encodeURIComponent(service)}%0A- *Message/Requirements*: ${encodeURIComponent(message || 'Please contact me regarding my project requirements.')}`;

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
      window.open(whatsappUrl, '_blank');
    });
  }
});
