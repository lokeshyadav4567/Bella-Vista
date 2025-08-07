// Menu data with Indian currency
const menuItems = [
    {
        id: 1,
        name: "Truffle Arancini",
        description: "Crispy risotto balls with truffle oil and parmesan",
        price: "₹1,200",
        category: "appetizers",
        image: "/placeholder.svg?height=200&width=300&text=Truffle+Arancini"
    },
    {
        id: 2,
        name: "Burrata Caprese",
        description: "Fresh burrata with heirloom tomatoes and basil",
        price: "₹1,400",
        category: "appetizers",
        image: "/placeholder.svg?height=200&width=300&text=Burrata+Caprese"
    },
    {
        id: 3,
        name: "Grilled Salmon",
        description: "Atlantic salmon with lemon herb butter and seasonal vegetables",
        price: "₹2,400",
        category: "mains",
        image: "/placeholder.svg?height=200&width=300&text=Grilled+Salmon"
    },
    {
        id: 4,
        name: "Ribeye Steak",
        description: "12oz prime ribeye with garlic mashed potatoes",
        price: "₹3,600",
        category: "mains",
        image: "/placeholder.svg?height=200&width=300&text=Ribeye+Steak"
    },
    {
        id: 5,
        name: "Lobster Ravioli",
        description: "House-made pasta with lobster in cream sauce",
        price: "₹2,800",
        category: "mains",
        image: "/placeholder.svg?height=200&width=300&text=Lobster+Ravioli"
    },
    {
        id: 6,
        name: "Tiramisu",
        description: "Classic Italian dessert with espresso and mascarpone",
        price: "₹800",
        category: "desserts",
        image: "/placeholder.svg?height=200&width=300&text=Tiramisu"
    },
    {
        id: 7,
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with vanilla ice cream",
        price: "₹700",
        category: "desserts",
        image: "/placeholder.svg?height=200&width=300&text=Chocolate+Lava+Cake"
    },
    {
        id: 8,
        name: "House Wine Selection",
        description: "Red, white, or rosé from our curated collection",
        price: "₹600-1,200",
        category: "beverages",
        image: "/placeholder.svg?height=200&width=300&text=Wine+Selection"
    },
    {
        id: 9,
        name: "Craft Cocktails",
        description: "Signature cocktails made with premium spirits",
        price: "₹800-1,400",
        category: "beverages",
        image: "/placeholder.svg?height=200&width=300&text=Craft+Cocktails"
    }
];

// DOM elements
const menuGrid = document.getElementById('menuGrid');
const categoryButtons = document.querySelectorAll('.category-btn');
const reservationForm = document.getElementById('reservationForm');
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderMenuItems('all');
    setupEventListeners();
    setupScrollAnimations();
    setupSmoothScrolling();
});

// Render menu items
function renderMenuItems(category) {
    const filteredItems = category === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);
    
    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-item fade-in">
            <img src="${item.image}" alt="${item.name}">
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h3>${item.name}</h3>
                    <div class="menu-item-price">${item.price}</div>
                </div>
                <p>${item.description}</p>
            </div>
        </div>
    `).join('');
    
    // Trigger animation for new items
    setTimeout(() => {
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('visible');
            }, index * 100);
        });
    }, 50);
}

// Setup event listeners
function setupEventListeners() {
    // Menu category filtering
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Filter menu items
            const category = this.getAttribute('data-category');
            renderMenuItems(category);
        });
    });

    // Reservation form submission
    reservationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const reservationData = {};
        for (let [key, value] of formData.entries()) {
            reservationData[key] = value;
        }
        
        // Simulate form submission
        console.log('Reservation submitted:', reservationData);
        alert('Reservation request submitted! We\'ll contact you shortly to confirm.');
        
        // Reset form
        this.reset();
    });

    // Mobile menu toggle
    mobileToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
    });
}

// Setup scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Setup smooth scrolling for navigation links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Set minimum date for reservation form to today
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
});

// Gallery lightbox functionality (simple version)
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <img src="${img.src}" alt="${img.alt}">
                    <button class="lightbox-close">&times;</button>
                </div>
            `;
            
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            // Close lightbox
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
                    document.body.removeChild(lightbox);
                    document.body.style.overflow = 'auto';
                }
            });
        });
    });
});

// Add lightbox styles dynamically
const lightboxStyles = `
    .lightbox {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease;
    }
    
    .lightbox-content {
        position: relative;
        max-width: 90%;
        max-height: 90%;
    }
    
    .lightbox img {
        width: 100%;
        height: auto;
        border-radius: 10px;
    }
    
    .lightbox-close {
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        padding: 5px 10px;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;

// Inject lightbox styles
const styleSheet = document.createElement('style');
styleSheet.textContent = lightboxStyles;
document.head.appendChild(styleSheet);