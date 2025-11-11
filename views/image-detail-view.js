class ImageDetailView {
  constructor() {
    this.detailImage = document.getElementById('detailImage');
  }

  setImage(src, alt = 'Detail Image') {
    if (this.detailImage) {
      this.detailImage.src = src;
      this.detailImage.alt = alt;
    }
  }

  getImageSrcFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('image');
  }
}

export default ImageDetailView;
