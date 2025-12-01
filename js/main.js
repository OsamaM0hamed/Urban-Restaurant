
// Lightweight JS for interactions: sticky CTA, lightbox, reviews carousel and Reserve modal (stubbed).
document.addEventListener('DOMContentLoaded', function(){
  // Lightbox
  const galleryButtons = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let imgs = galleryButtons.map(b => b.getAttribute('data-src'));
  let current = 0;

  function openLightbox(i){
    current = i;
    lightboxImg.src = imgs[current];
    lightboxImg.alt = 'Preview image ' + (current+1);
    lightbox.style.display = 'flex';
    lightbox.setAttribute('aria-hidden','false');
    lightboxClose.focus();
  }

  galleryButtons.forEach((btn, i) => {
    btn.addEventListener('click', () => openLightbox(i));
  });

  function closeLightbox(){
    lightbox.style.display = 'none';
    lightbox.setAttribute('aria-hidden','true');
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) closeLightbox();
  });
  lightboxPrev.addEventListener('click', () => {
    current = (current - 1 + imgs.length) % imgs.length;
    lightboxImg.src = imgs[current];
  });
  lightboxNext.addEventListener('click', () => {
    current = (current + 1) % imgs.length;
    lightboxImg.src = imgs[current];
  });

  // Reviews carousel (auto + accessible)
  const reviews = [
    {text: "Fantastic atmosphere and unforgettable flavors!", author: "Sarah M."},
    {text: "Best dinner I've had in the city — can't wait to come back.", author: "James P."},
    {text: "Perfect spot for date night. Highly recommend!", author: "Laura K."}
  ];
  const reviewsCarousel = document.getElementById('reviewsCarousel');
  let rIndex = 0;

  function showReview(i){
    const r = reviews[i];
    reviewsCarousel.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'review-card';
    card.innerHTML = '<p class="review-text">“' + r.text + '”</p><div class="review-author">— ' + r.author + '</div>';
    reviewsCarousel.appendChild(card);
  }
  showReview(rIndex);
  setInterval(() => {
    rIndex = (rIndex + 1) % reviews.length;
    showReview(rIndex);
  }, 3500);

  // Sticky reserve opens booking link (this is intentionally simple — replace with your booking endpoint)
  function openBooking(){
    // For production: open a reservation widget or deep-link to Bookings system.
    window.location.href = "mailto:reservations@urban.example?subject=Table%20Reservation";
  }
  document.getElementById('reserveNow').addEventListener('click', openBooking);
  document.getElementById('reserveSticky').addEventListener('click', openBooking);
  document.getElementById('reserveTop').addEventListener('click', openBooking);

  // Progressive image loading: replace large hero image background with the signature dish
  // (images are svg placeholders in this package)
});
