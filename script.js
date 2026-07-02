// ========================================
// TECH GADGET - JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // 1. HAMBURGER MENU
    // ========================================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // ========================================
    // 2. CTA BUTTON
    // ========================================
    const ctaBtn = document.getElementById('ctaBtn');
    
    if (ctaBtn) {
        ctaBtn.addEventListener('click', function() {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-check"></i> Added to Cart! 🛒';
                this.style.background = 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                    this.style.background = '';
                }, 3000);
            }, 1500);
        });
    }
    
    // ========================================
    // 3. ADD TO CART BUTTONS
    // ========================================
    document.querySelectorAll('.product-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const originalText = this.innerHTML;
            this.innerHTML = '✅ Added!';
            this.style.background = '#2ecc71';
            this.style.color = 'white';
            this.style.borderColor = '#2ecc71';
            
            // Update cart badge
            const badge = document.querySelector('.cart-badge');
            if (badge) {
                let count = parseInt(badge.textContent) || 0;
                count++;
                badge.textContent = count;
                badge.style.transform = 'scale(1.5)';
                setTimeout(() => badge.style.transform = 'scale(1)', 300);
            }
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
                this.style.color = '';
                this.style.borderColor = '';
            }, 2000);
        });
    });
    
    // ========================================
    // 4. NAVIGATION ACTIVE LINK
    // ========================================
    const navLinksAll = document.querySelectorAll('.nav-links a');
    
    navLinksAll.forEach(link => {
        link.addEventListener('click', function() {
            navLinksAll.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            if (window.innerWidth <= 767) {
                navLinks.classList.remove('active');
                if (hamburger) {
                    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
                }
            }
        });
    });
    
    // ========================================
    // 5. SCROLL REVEAL ANIMATIONS
    // ========================================
    const revealElements = document.querySelectorAll(
        '.product-card, .category-card, .feature-card, .testimonial-card'
    );
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });
    
    // ========================================
    // 6. SMOOTH SCROLL
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========================================
    // 7. SEARCH ICON
    // ========================================
    const searchIcon = document.querySelector('.search-icon');
    if (searchIcon) {
        searchIcon.addEventListener('click', function(e) {
            e.preventDefault();
            alert('🔍 Search functionality coming soon!');
        });
    }
    
    // ========================================
    // 8. CONSOLE WELCOME
    // ========================================
    console.log('🛍️ Tech Gadget - Premium Tech Store');
    console.log('📱 Responsive | 🎨 2025 Aesthetics');
    console.log('🚀 Powered by DecodeLabs');
    
    // ========================================
    // 9. KEYBOARD ACCESSIBILITY
    // ========================================
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            if (hamburger) {
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
    });
    
    console.log('✅ Tech Gadget loaded successfully! 🎉');
});