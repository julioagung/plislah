class ImageModel {
  constructor() {
    this.images = [
      { id: 1, src: 'images/1.jpg', description: 'Bakugou: oi oi' },
      { id: 2, src: 'images/2.jpeg', description: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
      { id: 3, src: 'images/3.jpg', description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.' }
    ];
  }

  getImageBySrc(src) {
    return this.images.find(image => image.src === src);
  }

  getAllImages() {
    return this.images;
  }
}

export default ImageModel;
