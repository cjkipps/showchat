
// Image Modal Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if modal exists on this page
    const modalElement = document.getElementById('imageModal');
    if (!modalElement) return;
    
    const clickableImages = document.querySelectorAll('.media-card img, .project-hero-image, .resume-image, .brand-logo, .hero-image');
    const modal = new bootstrap.Modal(modalElement);
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('imageModalLabel');
    
    clickableImages.forEach(function(img) {
        img.style.cursor = 'pointer';
        
        img.addEventListener('click', function() {
            modalImage.src = this.src;
            modalImage.alt = this.alt;
            modalTitle.textContent = this.alt || 'Image Preview';
            modal.show();
        });
    });
});