document.addEventListener('DOMContentLoaded', () => {
    // Background Slideshow Logic
    const slides = document.querySelectorAll('.bg-slideshow .slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        const slideInterval = 6000; // 6 seconds per slide

        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, slideInterval);
    }

    // Set Active Navigation Link based on current URL
    const currentLocation = location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-item a');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (currentLocation === linkPath || (currentLocation === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll, .stagger-1, .stagger-2, .stagger-3, .stagger-4').forEach(element => {
        element.classList.add('animate-on-scroll');
        observer.observe(element);
    });

    // AI Assistant Logic
    const chatBtn = document.getElementById('ai-chat-btn');
    const chatWindow = document.getElementById('ai-chat-window');
    const closeBtn = document.getElementById('close-chat');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-chat');
    const chatBody = document.getElementById('chat-body');

    if (chatBtn && chatWindow) {
        chatBtn.addEventListener('click', () => {
            chatWindow.classList.add('active');
            chatBtn.style.display = 'none';
        });

        closeBtn.addEventListener('click', () => {
            chatWindow.classList.remove('active');
            chatBtn.style.display = 'flex';
        });

        const appendMessage = (text, sender) => {
            const msgDiv = document.createElement('div');
            msgDiv.classList.add(sender === 'user' ? 'user-message' : 'ai-message');
            msgDiv.textContent = text;
            chatBody.appendChild(msgDiv);
            chatBody.scrollTop = chatBody.scrollHeight;
        };

        const handleSend = () => {
            const text = chatInput.value.trim();
            if (text) {
                appendMessage(text, 'user');
                chatInput.value = '';
                
                // Simulate AI response
                setTimeout(() => {
                    const responses = [
                        "I can help you find products! Are you looking for CNC machining or Assemblies?",
                        "Meriden Manufacturing has been in business since 1965. How can I assist you with your aerospace needs today?",
                        "You can easily request a quote using the RFQ tab. Can I direct you there?",
                        "Our facility is AS9100 certified. Would you like to read more about our Quality Assurance?",
                        "I'm an AI assistant, still learning! Please feel free to use the Contact Us page for detailed inquiries."
                    ];
                    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                    appendMessage(randomResponse, 'ai');
                }, 1000);
            }
        };

        sendBtn.addEventListener('click', handleSend);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }
});
