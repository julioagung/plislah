import ImageDetailView from '../views/image-detail-view.js';
import ImageModel from '../models/image-model.js';

class ImageDetailPresenter {
  constructor() {
    this.model = new ImageModel();
    this.view = new ImageDetailView();
    this.init();
  }

  init() {
    // Get image src from URL hash parameter
    const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
    const imageSrc = urlParams.get('image') || this.view.getImageSrcFromUrl();
    if (imageSrc) {
      this.view.setImage(imageSrc);
    }
  }
}

export default ImageDetailPresenter;
