// js/main.js
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Populate data from siteConfig
    populateConfigData();
    populateServices();
    populatePricing();
    populateMarquee();
    populateFAQ();

    // Event Listeners
    setupNavbar();
    setupMobileMenu();
    setupAnimations();
    setupWhatsApp();
    setupAppointmentForm();
    setupFAQ();
});

function populateConfigData() {
    const config = window.siteConfig;
    
    // Bio
    document.getElementById('about-bio').textContent = config.lawyer.bio;
    
    // Footer
    document.getElementById('footer-disclaimer').textContent = config.lawyer.footerText;
    
    // Counters
    document.getElementById('company-counter').dataset.target = parseInt(config.lawyer.companyCount);
}

function populateServices() {
    const grid = document.getElementById('services-grid');
    const select = document.getElementById('form-service');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    // Also populate appointment form dropdown dynamically
    if (select) {
        select.innerHTML = '<option value="" disabled selected>Select a legal service...</option>';
    }

    window.siteConfig.services.forEach(service => {
        // Populate service cards
        const card = document.createElement('div');
        card.className = 'service-card';
        card.innerHTML = `
            <div class="service-card-header">
                <div class="service-icon"><i data-lucide="${service.icon}"></i></div>
                <span class="service-tag">Legal Assistance</span>
            </div>
            <h3>${service.title}</h3>
            <p>${service.shortDesc}</p>
            <div class="service-card-meta">
                <span class="meta-quote"><i data-lucide="message-square"></i> Contact for Fee Quotation</span>
            </div>
            <div class="service-card-actions">
                <a href="#appointment" class="btn btn-primary" onclick="setServiceDropdown('${service.title}')">
                    <i data-lucide="calendar"></i> Book Now
                </a>
                <button class="btn btn-whatsapp" onclick="openWhatsAppContext('${service.title}')">
                    <i data-lucide="message-circle"></i> Inquire
                </button>
            </div>
        `;
        grid.appendChild(card);

        // Populate dropdown option
        if (select) {
            const opt = document.createElement('option');
            opt.value = service.title;
            opt.textContent = service.title;
            select.appendChild(opt);
        }
    });
    
    if (select) {
        const otherOpt = document.createElement('option');
        otherOpt.value = "Other Legal Matter";
        otherOpt.textContent = "Other Legal Matter";
        select.appendChild(otherOpt);
    }
    
    // Re-initialize icons for dynamically added elements
    lucide.createIcons();
}

function setServiceDropdown(title) {
    const select = document.getElementById('form-service');
    if (select) {
        for (let i = 0; i < select.options.length; i++) {
            if (select.options[i].value === title || select.options[i].text === title) {
                select.selectedIndex = i;
                break;
            }
        }
    }
}

function openWhatsAppContext(serviceTitle) {
    const msg = encodeURIComponent(`Hello Advocate Bhanubhakta Bhandari, I am interested in ${serviceTitle} services. Please provide the procedure guidance and fee quotation.`);
    const phone = window.siteConfig.contact.whatsapp[0].replace(/\D/g, '');
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
}

function populatePricing() {
    const tbody = document.getElementById('pricing-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    window.siteConfig.services.forEach(service => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="pricing-service-title">
                    <i data-lucide="${service.icon}" class="pricing-icon"></i>
                    <strong>${service.title}</strong>
                </div>
            </td>
            <td>
                <span class="pricing-badge"><i data-lucide="calculator"></i> Contact for Quotation</span>
            </td>
            <td class="pricing-desc">${service.included || service.shortDesc}</td>
            <td>
                <a href="#appointment" class="btn btn-secondary pricing-action-btn" onclick="setServiceDropdown('${service.title}')">
                    <i data-lucide="mail"></i> Get Quote
                </a>
            </td>
        `;
        tbody.appendChild(tr);
    });

    lucide.createIcons();
}

function populateMarquee() {
    const content = document.getElementById('marquee-content');
    if (!content) return;
    
    const companies = window.siteConfig.registeredCompanies;
    let html = '';
    
    // Duplicate 2 times for seamless infinite scroll
    for (let i = 0; i < 2; i++) {
        companies.forEach(company => {
            html += `
                <div class="marquee-item">
                    <div class="company-badge-icon"><i data-lucide="building-2"></i></div>
                    <div class="company-badge-info">
                        <span class="company-name">${company.name}</span>
                        ${company.type ? `<span class="company-type">${company.type}</span>` : ''}
                    </div>
                </div>
            `;
        });
    }
    
    content.innerHTML = html;
    lucide.createIcons();
}

function populateFAQ() {
    const container = document.getElementById('faq-container');
    if (!container) return;
    
    let html = '';
    window.siteConfig.faqs.forEach((faq, index) => {
        html += `
            <div class="faq-item">
                <button class="faq-question">
                    ${faq.question}
                    <i data-lucide="plus" class="faq-icon"></i>
                </button>
                <div class="faq-answer">
                    <p>${faq.answer}</p>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
    lucide.createIcons();
}

function setupFAQ() {
    const questions = document.querySelectorAll('.faq-question');
    questions.forEach(q => {
        q.addEventListener('click', () => {
            const item = q.parentElement;
            const answer = q.nextElementSibling;
            const icon = q.querySelector('.faq-icon');
            
            // Toggle active class
            item.classList.toggle('active');
            
            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
                // We don't change icon because CSS handles rotation
            } else {
                answer.style.maxHeight = null;
            }
        });
    });
}

function setupNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function setupMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('mobile-nav-close');
    const overlay = document.getElementById('mobile-nav');
    const links = document.querySelectorAll('.mobile-link');
    
    toggleBtn.addEventListener('click', () => {
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeBtn.addEventListener('click', () => {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    links.forEach(link => {
        link.addEventListener('click', () => {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

function setupAnimations() {
    // Scroll Reveals
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        
        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Check on load
    
    // Number Counter Animation
    const counter = document.getElementById('company-counter');
    if (counter) {
        let hasCounted = false;
        
        const countUp = () => {
            if (hasCounted) return;
            
            const target = parseInt(counter.dataset.target) || 300;
            const duration = 2000;
            const step = target / (duration / 16); // 60fps
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    counter.textContent = target + '+';
                    clearInterval(timer);
                    hasCounted = true;
                } else {
                    counter.textContent = Math.floor(current) + '+';
                }
            }, 16);
        };
        
        // Trigger counter when visible
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                countUp();
                observer.disconnect();
            }
        });
        observer.observe(counter);
    }
}

function setupWhatsApp() {
    const floatingBtn = document.getElementById('floating-wa');
    const popup = document.getElementById('wa-popup');
    const numberBtns = document.querySelectorAll('.wa-number-btn');
    
    // Toggle popup
    floatingBtn.addEventListener('click', () => {
        popup.classList.toggle('active');
    });
    
    // Close popup if clicking outside
    document.addEventListener('click', (e) => {
        if (!floatingBtn.contains(e.target) && !popup.contains(e.target)) {
            popup.classList.remove('active');
        }
    });
    
    // Handle number clicks
    numberBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const phone = btn.dataset.phone;
            window.open(`https://wa.me/${phone}`, '_blank');
            popup.classList.remove('active');
        });
    });
}

function setupAppointmentForm() {
    const form = document.getElementById('appointment-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('form-name').value;
        const phone = document.getElementById('form-phone').value;
        const service = document.getElementById('form-service').value;
        const date = document.getElementById('form-date').value;
        const time = document.getElementById('form-time').value;
        const method = document.getElementById('form-method').value;
        const message = document.getElementById('form-message').value;
        
        let waMsg = `Hello Advocate Bhanubhakta Bhandari, I would like to request a legal consultation.\n\n`;
        waMsg += `*Name:* ${name}\n`;
        waMsg += `*Phone:* ${phone}\n`;
        waMsg += `*Service:* ${service}\n`;
        if (date) waMsg += `*Preferred Date:* ${date}\n`;
        if (time) waMsg += `*Preferred Time:* ${time}\n`;
        waMsg += `*Method:* ${method}\n`;
        if (message) waMsg += `\n*Message:*\n${message}`;
        
        const encodedMsg = encodeURIComponent(waMsg);
        
        // Show selection popup to choose which number to send to
        const popup = document.getElementById('wa-popup');
        popup.classList.add('active');
        
        // Update popup buttons temporarily to send this message
        const btns = document.querySelectorAll('.wa-number-btn');
        
        // Remove old listeners by cloning
        btns.forEach(btn => {
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            
            newBtn.addEventListener('click', () => {
                const phoneNum = newBtn.dataset.phone;
                window.open(`https://wa.me/${phoneNum}?text=${encodedMsg}`, '_blank');
                popup.classList.remove('active');
                form.reset();
                
                // Re-setup regular whatsapp functionality after form submission
                setupWhatsApp();
            });
        });
    });
}
