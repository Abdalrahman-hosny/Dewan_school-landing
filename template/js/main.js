  document.addEventListener('DOMContentLoaded', function() {
            // Page Loading
            window.addEventListener('load', function() {
              setTimeout(function() {
                const loader = document.querySelector('.page-loader');
                if (loader) {
                  loader.classList.add('hidden');
                }
              }, 1000);
            });

            // Smooth Page Transitions
            const pageLinks = document.querySelectorAll('a[href$=".html"]:not([href^="http"]):not([target="_blank"])');
            
            pageLinks.forEach(link => {
              link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // تجاهل الروابط الخارجية والمراسي والروابط الخاصة
                if (!href || href.startsWith('http') || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:')) {
                  return;
                }
                
                e.preventDefault();
                
                // إظهار اللودر
                const loader = document.querySelector('.page-loader');
                if (loader) {
                  loader.classList.remove('hidden');
                }
                
                // الانتقال بعد التأثير
                setTimeout(function() {
                  window.location.href = href;
                }, 500);
              });
            });
            
            // Initialize Swiper (card-style)
            const swiper = new Swiper('.swiper', {
                loop: true,
                slidesPerView: 'auto',
                centeredSlides: true,
                spaceBetween: 24,
                autoplay: {
                    delay: 5500,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                effect: 'slide',
                speed: 700,
                breakpoints: {
                    0: { slidesPerView: 1, spaceBetween: 12 },
                    576: { slidesPerView: 1, spaceBetween: 16 },
                    768: { slidesPerView: 1.05, spaceBetween: 18 },
                    992: { slidesPerView: 'auto', spaceBetween: 24 }
                },
                on: {
                    init: function() {
                        // add active content class to current slide
                        animateSlideContent(this.slides[this.activeIndex]);
                        // slight entrance animation
                        this.slides.forEach(s => s.style.opacity = 0);
                        setTimeout(() => {
                            this.slides.forEach(s => s.style.transition = 'opacity 0.6s ease, transform 0.45s ease');
                            this.slides.forEach(s => s.style.opacity = 1);
                        }, 50);
                    },
                    slideChange: function() {
                        // remove active from all slide contents
                        this.slides.forEach(slide => {
                            const content = slide.querySelector('.slide-content');
                            if (content) content.classList.remove('active');
                        });
                        // add active to current slide content
                        setTimeout(() => {
                            animateSlideContent(this.slides[this.activeIndex]);
                        }, 120);
                    }
                }
            });

            // Animate slide content
            function animateSlideContent(slide) {
                const content = slide.querySelector('.slide-content');
                if (content) {
                    content.classList.add('active');
                }
            }
            
            // Navbar scroll effect
            const navbar = document.querySelector('.navbar');
            window.addEventListener('scroll', function() {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });

                        try {
                            const toggler = document.querySelector('.navbar-toggler');
                            const navbarCollapseEl = document.getElementById('navbarNav');
                            if (toggler && navbarCollapseEl) {
                                toggler.addEventListener('click', function () {
                                    const isShown = navbarCollapseEl.classList.contains('show');
                                    if (isShown) {
                                        navbarCollapseEl.classList.remove('show');
                                        toggler.setAttribute('aria-expanded', 'false');
                                    } else {
                                        navbarCollapseEl.classList.add('show');
                                        toggler.setAttribute('aria-expanded', 'true');
                                    }
                                });
                            }
                        } catch (e) {
                            // no-op
                        }
        });
        document.addEventListener('DOMContentLoaded', function() {
  // Intersection Observer for fade-up animation
  const animateCards = () => {
    const cards = document.querySelectorAll('.service-card-elegant');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));
  };

  animateCards();

  // Service Modal Setup
  const serviceModal = document.getElementById('serviceModal');
  if (serviceModal) {
    serviceModal.addEventListener('show.bs.modal', function(event) {
      const button = event.relatedTarget;
      const title = button.getAttribute('data-title');
      const desc = button.getAttribute('data-desc');

      const modalTitle = serviceModal.querySelector('.modal-title');
      const modalDesc = serviceModal.querySelector('.modal-desc');

      modalTitle.textContent = title;
      modalDesc.textContent = desc;
    });
  }
});
// تأخير ظهور الأنيميشن عند التمرير
document.addEventListener("DOMContentLoaded", function() {
    const animateElements = document.querySelectorAll('.animate__animated');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__fadeIn');
            }
        });
    }, { threshold: 0.1 });

    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Counter Animation للأرقام
    const counterElements = document.querySelectorAll('.stat-number');
    let countersAnimated = false;
    
    const animateCounter = (element) => {
        const target = element.textContent.trim();
        const isNumber = /^\+?\d+$/.test(target);
        
        if (!isNumber) return;
        
        const finalNumber = parseInt(target.replace('+', ''));
        const duration = 2500; // مدة الأنيميشن بالميلي ثانية
        const steps = 80;
        const increment = finalNumber / steps;
        const stepDuration = duration / steps;
        let current = 0;
        
        element.textContent = '0';
        element.classList.add('counting');
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= finalNumber) {
                element.textContent = target; // إعادة النص الأصلي مع علامة +
                element.classList.remove('counting');
                clearInterval(timer);
            } else {
                element.textContent = '+' + Math.floor(current);
            }
        }, stepDuration);
    };
    
    // مراقبة ظهور قسم الإحصائيات
    const statsSection = document.querySelector('.static-info');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    countersAnimated = true;
                    counterElements.forEach((counter, index) => {
                        setTimeout(() => {
                            animateCounter(counter);
                        }, index * 100); // تأخير بسيط بين كل رقم
                    });
                }
            });
        }, { threshold: 0.3 });
        
        statsObserver.observe(statsSection);
    }
});

// وظيفة أزرار "احجز استشارة"
document.addEventListener('DOMContentLoaded', function() {
    // جميع أزرار "احجز استشارة"
    const bookButtons = document.querySelectorAll('.cta-button');
    
    bookButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // الانتقال إلى قسم التواصل
            const contactSection = document.querySelector('#contact-us');
            if (contactSection) {
                contactSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // تركيز على حقل الاسم بعد الانتقال
                setTimeout(() => {
                    const nameInput = document.querySelector('.contact-form input[type="text"]');
                    if (nameInput) {
                        nameInput.focus();
                    }
                }, 1000);
            }
        });
    });
    
    // Smooth scrolling لجميع الروابط الداخلية
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // تجاهل الروابط الفارغة أو التي تحتوي فقط على #
            if (!href || href === '#') {
                e.preventDefault();
                return;
            }
            
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                e.preventDefault();
                
                // إغلاق القائمة في الموبايل إذا كانت مفتوحة
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                        toggle: false
                    });
                    bsCollapse.hide();
                }
                
                // الانتقال السلس للعنصر المستهدف
                setTimeout(() => {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 300);
            }
        });
    });
});

// استخراج الألوان من اللوجو وتطبيقها على النافبار
document.addEventListener('DOMContentLoaded', function() {
    const logoImg = document.querySelector('.navbar-logo img');
    
    if (logoImg) {
        // انتظار تحميل الصورة
        if (logoImg.complete) {
            extractColorsFromLogo(logoImg);
        } else {
            logoImg.addEventListener('load', function() {
                extractColorsFromLogo(logoImg);
            });
        }
    }
    
    function extractColorsFromLogo(img) {
        try {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            canvas.width = img.naturalWidth || img.width;
            canvas.height = img.naturalHeight || img.height;
            
            ctx.drawImage(img, 0, 0);
            
            // استخراج بيانات البكسل
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const pixels = imageData.data;
            
            // تحليل الألوان
            const colorMap = {};
            const sampleSize = Math.floor(pixels.length / 4 / 100); // عينة من البكسل
            
            for (let i = 0; i < pixels.length; i += sampleSize * 4) {
                const r = pixels[i];
                const g = pixels[i + 1];
                const b = pixels[i + 2];
                const a = pixels[i + 3];
                
                // تجاهل البكسل الشفاف
                if (a < 128) continue;
                
                // تحويل RGB إلى hex
                const hex = rgbToHex(r, g, b);
                
                // تجميع الألوان المتشابهة
                const colorKey = getColorKey(r, g, b);
                if (!colorMap[colorKey]) {
                    colorMap[colorKey] = { r, g, b, count: 0 };
                }
                colorMap[colorKey].count++;
            }
            
            // العثور على الألوان الأكثر شيوعاً
            const sortedColors = Object.values(colorMap)
                .sort((a, b) => b.count - a.count)
                .filter(color => {
                    // تصفية الألوان البيضاء والسوداء الشديدة
                    const brightness = (color.r + color.g + color.b) / 3;
                    return brightness > 30 && brightness < 240;
                });
            
            if (sortedColors.length > 0) {
                // اللون الأساسي (الأكثر شيوعاً)
                const primaryColor = sortedColors[0];
                const primaryHex = rgbToHex(primaryColor.r, primaryColor.g, primaryColor.b);
                
                // اللون الثانوي (ثاني أكثر لون شيوعاً)
                let secondaryColor = sortedColors[1] || primaryColor;
                const secondaryHex = rgbToHex(secondaryColor.r, secondaryColor.g, secondaryColor.b);
                
                // لون النص (أغمق لون)
                const darkColor = sortedColors
                    .filter(c => (c.r + c.g + c.b) / 3 < 100)
                    .sort((a, b) => (a.r + a.g + a.b) - (b.r + b.g + b.b))[0] || 
                    { r: 44, g: 36, b: 22 };
                
                const textColor = rgbToHex(darkColor.r, darkColor.g, darkColor.b);
                
                // لون hover (أفتح قليلاً من الأساسي)
                const hoverColor = lightenColor(primaryColor.r, primaryColor.g, primaryColor.b, 0.1);
                const hoverHex = rgbToHex(hoverColor.r, hoverColor.g, hoverColor.b);
                
                // لون hover أغمق للزر
                const buttonHoverColor = darkenColor(primaryColor.r, primaryColor.g, primaryColor.b, 0.15);
                const buttonHoverHex = rgbToHex(buttonHoverColor.r, buttonHoverColor.g, buttonHoverColor.b);
                
                // تطبيق الألوان على CSS Variables
                document.documentElement.style.setProperty('--logo-primary-color', primaryHex);
                document.documentElement.style.setProperty('--logo-primary-dark', buttonHoverHex);
                document.documentElement.style.setProperty('--logo-primary-shadow', `rgba(${primaryColor.r}, ${primaryColor.g}, ${primaryColor.b}, 0.3)`);
                document.documentElement.style.setProperty('--logo-text-color', textColor);
                document.documentElement.style.setProperty('--logo-hover-color', hoverHex);
            }
        } catch (error) {
            console.log('Error extracting colors from logo:', error);
            // استخدام ألوان افتراضية في حالة الخطأ
            applyDefaultColors();
        }
    }
    
    function rgbToHex(r, g, b) {
        return "#" + [r, g, b].map(x => {
            const hex = x.toString(16);
            return hex.length === 1 ? "0" + hex : hex;
        }).join("");
    }
    
    function getColorKey(r, g, b) {
        // تجميع الألوان المتشابهة في مجموعات
        const tolerance = 20;
        return `${Math.floor(r / tolerance)},${Math.floor(g / tolerance)},${Math.floor(b / tolerance)}`;
    }
    
    function lightenColor(r, g, b, amount) {
        return {
            r: Math.min(255, Math.floor(r + (255 - r) * amount)),
            g: Math.min(255, Math.floor(g + (255 - g) * amount)),
            b: Math.min(255, Math.floor(b + (255 - b) * amount))
        };
    }
    
    function darkenColor(r, g, b, amount) {
        return {
            r: Math.max(0, Math.floor(r * (1 - amount))),
            g: Math.max(0, Math.floor(g * (1 - amount))),
            b: Math.max(0, Math.floor(b * (1 - amount)))
        };
    }
    
    function applyDefaultColors() {
        // ألوان افتراضية من animations.css
        document.documentElement.style.setProperty('--logo-primary-color', '#c4a24c');
        document.documentElement.style.setProperty('--logo-primary-dark', '#a0853d');
        document.documentElement.style.setProperty('--logo-primary-shadow', 'rgba(196, 162, 76, 0.3)');
        document.documentElement.style.setProperty('--logo-text-color', '#2c2416');
        document.documentElement.style.setProperty('--logo-hover-color', '#d4b25c');
    }
});

// Mobile Menu Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    if (mobileMenuToggle && mobileMenu) {
        // Toggle menu on button click
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenuToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (mobileMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when clicking on a link
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = event.target.closest('.navbar-custom');
            if (!isClickInsideNav && mobileMenu.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close menu on window resize (if screen becomes larger)
        window.addEventListener('resize', function() {
            if (window.innerWidth > 992) {
                mobileMenuToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});

// Features Section Animation on Scroll
document.addEventListener('DOMContentLoaded', function() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    // Add initial state
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    });
    
    // Intersection Observer for scroll animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    featureCards.forEach(card => {
        observer.observe(card);
    });
});

// About Section Statistics Counter Animation
document.addEventListener('DOMContentLoaded', function() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target'));
        const startValue = parseInt(element.getAttribute('data-start')) || Math.floor(target * 0.8);
        const statLabel = element.closest('.stat-item').querySelector('.stat-label');
        const isPercentage = statLabel && statLabel.textContent.includes('%');
        const duration = 2000; // 2 seconds
        const steps = 60;
        const difference = target - startValue;
        const increment = difference / steps;
        const stepDuration = duration / steps;
        let current = startValue;
        
        // Set initial value
        if (isPercentage) {
            element.textContent = startValue;
        } else {
            element.textContent = startValue;
        }
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                if (isPercentage) {
                    element.textContent = target;
                } else {
                    element.textContent = target;
                }
                clearInterval(timer);
            } else {
                if (isPercentage) {
                    element.textContent = Math.floor(current);
                } else {
                    element.textContent = Math.floor(current);
                }
            }
        }, stepDuration);
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                statNumbers.forEach((stat, index) => {
                    setTimeout(() => {
                        animateCounter(stat);
                    }, index * 200);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    const aboutSection = document.querySelector('.about-section');
    if (aboutSection) {
        statsObserver.observe(aboutSection);
    }
});

// About Section Fade In Animation
document.addEventListener('DOMContentLoaded', function() {
    const aboutVisual = document.querySelector('.about-visual');
    const aboutText = document.querySelector('.about-text');
    const floatingCards = document.querySelectorAll('.floating-card');
    
    if (aboutVisual && aboutText) {
        aboutVisual.style.opacity = '0';
        aboutVisual.style.transform = 'translateX(-50px)';
        aboutVisual.style.transition = 'all 0.8s ease';
        
        aboutText.style.opacity = '0';
        aboutText.style.transform = 'translateX(50px)';
        aboutText.style.transition = 'all 0.8s ease 0.2s';
        
        floatingCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            card.style.transition = `all 0.6s ease ${0.4 + (index * 0.1)}s`;
        });
        
        const aboutObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    aboutVisual.style.opacity = '1';
                    aboutVisual.style.transform = 'translateX(0)';
                    aboutText.style.opacity = '1';
                    aboutText.style.transform = 'translateX(0)';
                    
                    floatingCards.forEach(card => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    });
                    
                    aboutObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });
        
        const aboutSection = document.querySelector('.about-section');
        if (aboutSection) {
            aboutObserver.observe(aboutSection);
        }
    }
});

// Download Section Loading Animation
document.addEventListener('DOMContentLoaded', function() {
    const loadingPercentage = document.querySelector('.loading-percentage');
    const progressBar = document.querySelector('.progress-bar');
    
    if (loadingPercentage && progressBar) {
        let percentage = 0;
        const duration = 3000; // 3 seconds
        const steps = 100;
        const increment = 100 / steps;
        const stepDuration = duration / steps;
        
        const updatePercentage = () => {
            percentage += increment;
            if (percentage >= 100) {
                percentage = 0; // Reset to loop
            }
            
            loadingPercentage.textContent = Math.floor(percentage) + '%';
            
            // Sync with progress bar animation
            const progressWidth = Math.min(percentage, 100);
            progressBar.style.width = progressWidth + '%';
        };
        
        // Start animation
        const timer = setInterval(updatePercentage, stepDuration);
        
        // Reset animation when section is visible
        const downloadObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    percentage = 0;
                    loadingPercentage.textContent = '0%';
                    progressBar.style.width = '0%';
                }
            });
        }, {
            threshold: 0.3
        });
        
        const downloadSection = document.querySelector('.download-section');
        if (downloadSection) {
            downloadObserver.observe(downloadSection);
        }
    }
});

// Page Loader - Hide on page load
document.addEventListener('DOMContentLoaded', function() {
    const pageLoader = document.querySelector('.page-loader');
    
    if (pageLoader) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                pageLoader.classList.add('hidden');
            }, 800);
        });
    }
});

// Page Loader - Show on page navigation
document.addEventListener('DOMContentLoaded', function() {
    const pageLoader = document.querySelector('.page-loader');
    const pageLinks = document.querySelectorAll('a[href$=".html"]:not([href^="http"]):not([target="_blank"])');
    
    pageLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignore external links, anchors, and special links
            if (!href || href.startsWith('http') || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:')) {
                return;
            }
            
            // Show loader
            if (pageLoader) {
                pageLoader.classList.remove('hidden');
            }
        });
    });
});

// Scroll to Top Button
document.addEventListener('DOMContentLoaded', function() {
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    
    if (scrollToTopBtn) {
        // Show/hide button on scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        });
        
        // Scroll to top on click
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
