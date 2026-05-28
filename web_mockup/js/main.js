document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      navToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
    });
  }

  // Scroll Animations (Reveal on scroll)
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -30px 0px'
  });

  revealElements.forEach(el => revealOnScroll.observe(el));

  // Timeline Navigation (System Page) - Accordion
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach(item => {
    item.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close other items
      timelineItems.forEach(i => i.classList.remove('active'));
      
      // Toggle current
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Contact Form (Formspree)
  const contactForm = document.getElementById('contact-form');
  const modal = document.getElementById('success-modal');
  const modalClose = document.getElementById('modal-close');

  if (contactForm && modal) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const messageInput = document.getElementById('form-message');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        alert('必須項目をすべて入力してください。');
        return;
      }

      const name = nameInput.value;
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = '送信中...';

      // _replyto に送信者メールをセット
      const replyToInput = contactForm.querySelector('input[name="_replyto"]');
      if (replyToInput) replyToInput.value = emailInput.value;

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { 'Accept': 'application/json' }
        });

        submitBtn.disabled = false;
        submitBtn.textContent = originalText;

        if (response.ok) {
          contactForm.reset();
          const modalNameSpan = document.getElementById('modal-user-name');
          if (modalNameSpan) modalNameSpan.textContent = name;
          modal.classList.add('active');
        } else {
          alert('送信に失敗しました。しばらく後にもう一度お試しください。');
        }
      } catch (_) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        alert('ネットワークエラーが発生しました。接続を確認してお試しください。');
      }
    });
  }

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  // Tab UI (System Page timeline switcher)
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  if (tabButtons.length > 0 && tabContents.length > 0) {
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        tabButtons.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // Add active to selected button and content
        btn.classList.add('active');
        const targetContent = document.getElementById(targetTab);
        if (targetContent) {
          targetContent.classList.add('active');
          
          // Reset timeline items active state in the activated tab
          // Make only the first timeline-item active by default
          const activeTimelineItems = targetContent.querySelectorAll('.timeline-item');
          activeTimelineItems.forEach((item, index) => {
            if (index === 0) {
              item.classList.add('active');
            } else {
              item.classList.remove('active');
            }
          });
        }
      });
    });
  }
});
