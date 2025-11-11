import ImageGalleryView from '../views/image-gallery-view.js';
import ImageModel from '../models/image-model.js';

class ImageGalleryPresenter {
  constructor() {
    this.model = new ImageModel();
    this.view = new ImageGalleryView();
    this.init();
  }

  init() {
    this.view.bindImageClick((imageSrc, imgElement) => {
      this.handleImageClick(imageSrc, imgElement);
    });
  }

  handleImageClick(imageSrc, imgElement) {
    // Get the description from the data attribute
    const card = imgElement.closest('.image-card');
    const description = card ? card.dataset.description : '';

    // Show modal instead of navigating
    // We need to access the HomePage instance to call showImageModal
    // Since presenters are initialized in HomePage, we can dispatch a custom event
    const modalEvent = new CustomEvent('showImageModal', {
      detail: { imageSrc, description }
    });
    document.dispatchEvent(modalEvent);
  }
}

export default ImageGalleryPresenter;
