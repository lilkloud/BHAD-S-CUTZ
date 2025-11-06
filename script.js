document.addEventListener('DOMContentLoaded', function() {
    const galleryImages = document.querySelectorAll('#gallery img');
    let currentImageIndex = 0;

    // Function to display the current image
    function displayImage() {
        galleryImages.forEach(img => img.style.display = 'none'); // Hide all images
        galleryImages[currentImageIndex].style.display = 'block'; // Show current image
    }

    // Initial display
    displayImage();

    // Add click event to change images
    document.getElementById('gallery').addEventListener('click', function() {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length; // Go to the next image
        displayImage(); // Display the new image
    });
});


// Lightbox functionality

function openLightbox(img) {
    // Create lightbox background
    const lightboxBg = document.createElement('div');
    lightboxBg.style.position = 'fixed';
    lightboxBg.style.top = 0;
    lightboxBg.style.left = 0;
    lightboxBg.style.width = '100%';
    lightboxBg.style.height = '100%';
    lightboxBg.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    lightboxBg.style.display = 'flex';
    lightboxBg.style.alignItems = 'center';
    lightboxBg.style.justifyContent = 'center';
    lightboxBg.style.zIndex = 9999;
    lightboxBg.id = 'lightbox-bg';

    // Create image inside lightbox
    const lightboxImg = document.createElement('img');
    lightboxImg.src = img.src;
    lightboxImg.style.maxWidth = '90%';
    lightboxImg.style.maxHeight = '90%';
    lightboxImg.style.borderRadius = '10px';
    lightboxImg.style.boxShadow = '0 0 20px gold';

    // Add the image to background
    lightboxBg.appendChild(lightboxImg);

    // Add background to body
    document.body.appendChild(lightboxBg);

    // Close lightbox when background is clicked
    lightboxBg.addEventListener('click', function() {
        document.body.removeChild(lightboxBg);
    });
}


// Scroll Animations
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(element => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom >= 0) {
        element.classList.add('visible');
      }
    });
  });
  

  function payWithPaystack() {
    var handler = PaystackPop.setup({
        key: 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxx',
        email: 'client@example.com',
        amount: 2500 * 100,
        currency: "NGN",
        ref: '' + Math.floor(Math.random() * 1000000000 + 1),
        callback: function(response) {
            alert('Payment complete! Reference: ' + response.reference);
        },
        onClose: function() {
            alert('Payment cancelled.');
        }
    });
    handler.openIframe();
}
const testimonials = [
    '"BADMAN got me looking sharp! 10/10 experience." - Jay',
    '"Clean fades, chill vibe, always on time!" - Sammy',
    '"Even my wedding cut was done to perfection!" - Tobi',
    '"Professional and punctual. Highly recommend." - Mike',
];
let currentIndex = 0;
function updateTestimonial() {
    document.getElementById("testimonial-box").innerHTML = `<p>${testimonials[currentIndex]}</p>`;
}
function nextTestimonial() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    updateTestimonial();
}
function prevTestimonial() {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    updateTestimonial();
}
setInterval(nextTestimonial, 5000);
updateTestimonial();
function openLightbox(img) {
    document.getElementById("lightbox-img").src = img.src;
    document.getElementById("lightbox").style.display = "flex";
}
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function sendBooking(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const location = document.getElementById('location').value;
    const style = document.getElementById('style').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const note = document.getElementById('note').value;

    const message = `Hello, I'd like to book a cut with BHAD'S CUTZ 💈

Name: ${name}
Phone: ${phone}
Location: ${location}
Style: ${style}
Date: ${date}
Time: ${time}
Notes: ${note || 'None'}

Looking forward to a fresh cut! 👌`;

    const whatsappURL = `https://wa.me/2348146223208?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  }

  function openLightbox(media) {
    const lightbox = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const video = document.getElementById("lightbox-video");

    if (media.tagName.toLowerCase() === "img") {
        img.src = media.src;
        img.style.display = "block";
        video.style.display = "none";
        video.pause();
    } else if (media.tagName.toLowerCase() === "video") {
        video.src = media.src;
        video.style.display = "block";
        img.style.display = "none";
    }

    lightbox.style.display = "flex";
}

function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    const video = document.getElementById("lightbox-video");

    lightbox.style.display = "none";
    video.pause();
}
