document.addEventListener('DOMContentLoaded', function() {
    // Perfume Data
    const perfumes = [
        {
            id: 1,
            name: "Midnight Oud",
            description: "A rich blend of oud, amber, and vanilla for a mysterious evening scent",
            price: 3499,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqgaQVNNTQGTVE6jf5gGjlyKh-CSDwDeRjLA&s"
        },
        {
            id: 2,
            name: "Ocean Breeze",
            description: "Fresh aquatic notes with citrus and sea salt for a daytime refresh",
            price: 2799,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRku4VkxTbc-61oxfRuGD9ASkPG-kIKH4cEuA&s"
        },
        {
            id: 3,
            name: "Royal Jasmine",
            description: "Floral elegance with jasmine, rose, and a hint of sandalwood",
            price: 3199,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJsrZRzAy5xRNirggi1Zecq0y5Bh4pZcbUfA&s"
        },
        {
            id: 4,
            name: "Spiced Citrus",
            description: "Zesty citrus blended with warm spices for a vibrant energy",
            price: 2599,
            image: "https://rukminim2.flixcart.com/image/850/1000/kog30y80/deodorant/r/q/7/400-refreshing-perfumed-body-spray-jasmine-made-in-u-a-e-2-original-imag2vrcb6nedshg.jpeg?q=90&crop=false"
        },
        {
            id: 5,
            name: "Vanilla Noir",
            description: "Luxurious vanilla with dark chocolate and tonka bean notes",
            price: 2999,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaMB5Q5x100xP_rRUZvQtatOb_WRaWGq3Img&s"
        },
        {
            id: 6,
            name: "Sandalwood Serenity",
            description: "Woody and warm with sandalwood, cedar, and a touch of lavender",
            price: 3299,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7qvXBe9myW_ABnJXkSLFD74kDFIYdujXhQA&s"
        }
    ];

    // Display perfumes in collection
    const perfumeGrid = document.querySelector('.perfume-grid');
    
    perfumes.forEach(perfume => {
        const perfumeCard = document.createElement('div');
        perfumeCard.className = 'perfume-card';
        perfumeCard.innerHTML = `
            <div class="perfume-img">
                <img src="${perfume.image}" alt="${perfume.name}">
            </div>
            <div class="perfume-info">
                <h3>${perfume.name}</h3>
                <p>${perfume.description}</p>
                <p class="price">₹${perfume.price.toLocaleString('en-IN')}</p>
            </div>
        `;
        perfumeGrid.appendChild(perfumeCard);
    });

    // Populate perfume select dropdown
    const perfumeSelect = document.getElementById('perfume');
    
    perfumes.forEach(perfume => {
        const option = document.createElement('option');
        option.value = perfume.id;
        option.textContent = `${perfume.name} - ₹${perfume.price.toLocaleString('en-IN')}`;
        perfumeSelect.appendChild(option);
    });

    // Update order summary when perfume is selected
    perfumeSelect.addEventListener('change', function() {
        const selectedId = parseInt(this.value);
        const selectedPerfume = perfumes.find(p => p.id === selectedId);
        const summaryContent = document.getElementById('summaryContent');
        const totalPrice = document.getElementById('totalPrice');
        const quantity = document.getElementById('quantity').value;
        
        if (selectedPerfume) {
            summaryContent.innerHTML = `
                <h4>${selectedPerfume.name}</h4>
                <p>${selectedPerfume.description}</p>
                <p>Price: ₹${selectedPerfume.price.toLocaleString('en-IN')}</p>
                <p>Quantity: ${quantity}</p>
            `;
            
            const total = selectedPerfume.price * quantity;
            totalPrice.textContent = `₹${total.toLocaleString('en-IN')}`;
        } else {
            summaryContent.innerHTML = '<p>Select a perfume to see details</p>';
            totalPrice.textContent = '₹0';
        }
    });

    // Update total price when quantity changes
    document.getElementById('quantity').addEventListener('input', function() {
        const selectedId = parseInt(perfumeSelect.value);
        const selectedPerfume = perfumes.find(p => p.id === selectedId);
        
        if (selectedPerfume) {
            const total = selectedPerfume.price * this.value;
            document.getElementById('totalPrice').textContent = `₹${total.toLocaleString('en-IN')}`;
            
            // Update quantity in summary
            const quantityDisplay = document.querySelector('#summaryContent p:last-child');
            if (quantityDisplay) {
                quantityDisplay.textContent = `Quantity: ${this.value}`;
            }
        }
    });

    // Handle order form submission
    const orderForm = document.getElementById('orderForm');
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const selectedId = parseInt(perfumeSelect.value);
        const selectedPerfume = perfumes.find(p => p.id === selectedId);
        
        if (!selectedPerfume) {
            alert('Please select a perfume');
            return;
        }
        
        const formData = {
            perfume: selectedPerfume.name,
            quantity: document.getElementById('quantity').value,
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            total: selectedPerfume.price * document.getElementById('quantity').value
        };
        
        // In a real app, you would send this data to a server
        console.log('Order submitted:', formData);
        
        // Show confirmation
        alert(`Thank you for your order, ${formData.name}!\n\nYour order for ${formData.quantity} x ${formData.perfume} (Total: ₹${formData.total.toLocaleString('en-IN')}) has been received.\nWe'll contact you shortly for confirmation.`);
        
        // Reset form
        this.reset();
        document.getElementById('summaryContent').innerHTML = '<p>Select a perfume to see details</p>';
        document.getElementById('totalPrice').textContent = '₹0';
    });

    // Handle contact form submission
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            phone: document.getElementById('contactPhone').value,
            message: document.getElementById('message').value
        };
        
        // In a real app, you would send this data to a server
        console.log('Contact form submitted:', formData);
        
        // Show confirmation
        alert(`Thank you for your message, ${formData.name}!\nWe'll get back to you soon.`);
        
        // Reset form
        this.reset();
    });

    // Handle newsletter subscription
    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input').value;
        
        // In a real app, you would send this data to a server
        console.log('Newsletter subscription:', email);
        
        // Show confirmation
        alert(`Thank you for subscribing with ${email}!\nYou'll receive our latest updates and offers.`);
        
        // Reset form
        this.reset();
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});