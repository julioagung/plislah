class ImageGalleryView {
  constructor() {
    this.imageCards = document.querySelectorAll('.image-card');
  }

  bindImageClick(handler) {
    this.imageCards.forEach(card => {
      card.addEventListener('click', (event) => {
        const imageSrc = card.dataset.image;
        const imgElement = card.querySelector('img');
        handler(imageSrc, imgElement);
      });
    });
  }

  setViewTransitionName(imgElement, name) {
    imgElement.style.viewTransitionName = name;
  }

  removeViewTransitionName(imgElement) {
    imgElement.style.viewTransitionName = '';
  }
}

export default ImageGalleryView;
