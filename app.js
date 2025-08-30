document.addEventListener('DOMContentLoaded', () => {

    const imageGallery = document.getElementById('imageGallery');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Sample images for the gallery. Replace with your own image URLs.
    const images = [
        'https://via.placeholder.com/1200x800.png?text=Property+Image+1',
        'https://via.placeholder.com/1200x800.png?text=Property+Image+2',
        'https://via.placeholder.com/1200x800.png?text=Property+Image+3',
        'https://via.placeholder.com/1200x800.png?text=Property+Image+4'
    ];

    let currentIndex = 0;

    // Function to update the image gallery
    const updateGallery = () => {
        // Clear existing images
        imageGallery.innerHTML = '';

        // Create and append the new image
        const img = document.createElement('img');
        img.src = images[currentIndex];
        img.alt = `Property Image ${currentIndex + 1}`;
        imageGallery.appendChild(img);

        // Update button visibility
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === images.length - 1;
    };

    // Event listeners for navigation buttons
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateGallery();
        } 
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < images.length - 1) {
            currentIndex++;
            updateGallery();
        }
    });

    // Initial load of the gallery
    updateGallery();

    console.log("TrustRent frontend is ready!");
});