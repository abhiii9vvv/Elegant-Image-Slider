document.addEventListener('DOMContentLoaded', function() {
    const nextBtn = document.querySelector('.next');
    const prevBtn = document.querySelector('.prev');
    const list = document.querySelector('.carousel .list');
    const items = document.querySelectorAll('.carousel .item');
    const thumbnails = document.querySelector('.thumbnails');
    const thumbnailItems = document.querySelectorAll('.thumbnails .thumbnail');

    let currentIndex = 0;
    let autoplayInterval;

    // Add transition styles for animation
    items.forEach(item => {
        item.style.transition = 'opacity 0.5s ease-in-out';
        item.style.opacity = 0;
    });

    // Create thumbnails dynamically for all slides
    function initializeThumbnails() {
        // Clear existing thumbnails
        thumbnails.innerHTML = '';
        
        // Create thumbnails for each slide
        items.forEach((item, index) => {
            // Extract background image URL
            const style = window.getComputedStyle(item);
            const bgImage = style.backgroundImage.slice(4, -1).replace(/"/g, "");
            
            // Create thumbnail element
            const thumbnail = document.createElement('div');
            thumbnail.classList.add('thumbnail');
            if (index === 0) thumbnail.classList.add('active');
            
            // Create image element
            const img = document.createElement('img');
            img.src = bgImage;
            img.alt = `Slide ${index + 1}`;
            img.loading = 'eager'; // Ensure images load immediately
            
            // Add click event
            thumbnail.addEventListener('click', () => {
                currentIndex = index;
                showSlide(currentIndex);
                resetAutoplay();
            });
            
            // Append to DOM
            thumbnail.appendChild(img);
            thumbnails.appendChild(thumbnail);
        });
        
        // Only show first few thumbnails if there are many
        const allThumbnails = thumbnails.querySelectorAll('.thumbnail');
        if (allThumbnails.length > 5) {
            allThumbnails.forEach((thumb, idx) => {
                if (idx > 4) {
                    thumb.style.display = 'none';
                }
            });
        }
    }

    function showSlide(index) {
        // Update slides with animation
        items.forEach(item => {
            item.style.display = 'none';
            item.style.opacity = 0;
        });
        
        items[index].style.display = 'block';
        setTimeout(() => {
            items[index].style.opacity = 1;
        }, 50);
        
        // Update thumbnails
        const thumbs = document.querySelectorAll('.thumbnails .thumbnail');
        thumbs.forEach(thumb => thumb.classList.remove('active'));
        thumbs[index].classList.add('active');
        
        // Reset animation
        const timeRunning = document.querySelector('.timeRunning');
        timeRunning.style.animation = 'none';
        setTimeout(() => {
            timeRunning.style.animation = 'runningTime 7s linear';
        }, 10);
    }
    
    // Start autoplay function
    function startAutoplay() {
        autoplayInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % items.length;
            showSlide(currentIndex);
        }, 7000); // 7 seconds matches the progress bar animation
    }
    
    // Reset autoplay timer
    function resetAutoplay() {
        clearInterval(autoplayInterval);
        startAutoplay();
    }

    // Initialize thumbnails
    initializeThumbnails();

    // Show first slide
    showSlide(currentIndex);
    
    // Start autoplay
    startAutoplay();

    // Event listeners for next/prev buttons
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % items.length;
        showSlide(currentIndex);
        resetAutoplay();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        showSlide(currentIndex);
        resetAutoplay();
    });
});

