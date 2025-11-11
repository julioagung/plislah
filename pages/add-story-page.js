import StoriesModel from '../models/stories-model.js';

class AddStoryPage {
  constructor() {
    this._content = null;
    this.storiesModel = new StoriesModel();
    this.selectedFile = null;
    this.previewUrl = null;
    this.stream = null;
    this.currentFacingMode = 'user'; // 'user' for front, 'environment' for back
  }

  render() {
    return `
      <nav class="navbar">
        <div class="navbar-brand">
          <button class="hamburger" aria-label="Menu">
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
          </button>
          <div class="logo-container">
            <img src="images/logo.png" alt="Our Paths Logo" class="brand-logo">
            <a href="#/" class="nav-logo">OUR PATHS</a>
          </div>
        </div>

        <ul class="nav-links">
          <li><a href="#/" class="nav-item" aria-label="Home"><i class="fas fa-home"></i> Home</a></li>
          <li><a href="#/add-story" class="nav-item active" aria-label="Add Story"><i class="fas fa-plus-circle"></i> Add Story</a></li>
          <li><a href="#/about" class="nav-item" aria-label="About"><i class="fas fa-info-circle"></i> About</a></li>
          <li><a href="#" class="nav-item" id="notificationBtn" aria-label="Notifications"><i class="fas fa-bell"></i> Notifications</a></li>
          <li><a href="#/logout" class="nav-item" aria-label="Log Out"><i class="fas fa-sign-out-alt"></i> Log Out</a></li>
        </ul>
      </nav>

      <main class="add-story-content" style="background: url('images/backgroundfix.jpg') no-repeat center center / cover;">
        <div class="add-story-container">
          <div class="add-story-header">
            <h1>Share Your Story</h1>
            <p>Upload a photo and tell us about your adventure</p>
          </div>

          <form class="add-story-form" id="addStoryForm">
            <div class="form-section">
              <div class="photo-upload-section">
                <div class="photo-upload-area" id="photoUploadArea">
                  <div class="upload-placeholder">
                    <i class="fas fa-cloud-upload-alt"></i>
                    <p>Click to upload or drag and drop</p>
                    <span>PNG, JPG up to 1MB</span>
                  </div>
                  <input type="file" id="photoInput" accept="image/*" style="display: none;">
                </div>
                <div class="photo-preview" id="photoPreview" style="display: none;">
                  <img id="previewImage" src="" alt="Preview">
                  <button type="button" class="remove-photo-btn" id="removePhotoBtn">
                    <i class="fas fa-times"></i>
                  </button>
                </div>
                <div class="camera-controls">
                  <button type="button" class="camera-btn" id="cameraBtn" title="Take Photo with Camera">
                    <i class="fas fa-camera"></i>
                    <span>Take Photo</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Camera Modal -->
            <div id="cameraModal" class="camera-modal" style="display: none;">
              <div class="camera-modal-content">
                <div class="camera-header">
                  <h3 id="cameraTitle">Take Photo</h3>
                  <button type="button" class="camera-close-btn" id="cameraCloseBtn">
                    <i class="fas fa-times"></i>
                  </button>
                </div>
                <div class="camera-body">
                  <video id="cameraVideo" autoplay playsinline style="display: block;"></video>
                  <img id="cameraPreview" src="" alt="Captured photo" style="display: none; max-width: 100%; max-height: 400px; border-radius: 0.5rem;">
                  <canvas id="cameraCanvas" style="display: none;"></canvas>
                </div>
                <div class="camera-footer">
                  <button type="button" class="camera-switch-btn" id="cameraSwitchBtn" style="display: none;">
                    <i class="fas fa-sync-alt"></i> Switch
                  </button>
                  <div class="camera-actions">
                    <button type="button" class="camera-cancel-btn" id="cameraCancelBtn">
                      <i class="fas fa-times"></i> Cancel
                    </button>
                    <button type="button" class="camera-capture-btn" id="cameraCaptureBtn">
                      <i class="fas fa-camera"></i> Capture
                    </button>
                    <button type="button" class="camera-retake-btn" id="cameraRetakeBtn" style="display: none;">
                      <i class="fas fa-redo"></i> Retake
                    </button>
                    <button type="button" class="camera-use-btn" id="cameraUseBtn" style="display: none;">
                      <i class="fas fa-check"></i> Use Photo
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div class="form-section">
              <div class="form-group">
                <label for="description" class="form-label">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  class="form-textarea modern-textarea"
                  placeholder="Tell us about your story..."
                  rows="4"
                  required
                ></textarea>
                <div class="char-counter">
                  <span id="charCount">0</span>/500
                </div>
              </div>
            </div>

            <div class="form-section">
              <div class="location-section">
                <div class="location-toggle">
                  <label class="checkbox-wrapper">
                    <input type="checkbox" id="includeLocation" class="modern-checkbox">
                    <span class="checkmark"></span>
                    Include my location
                  </label>
                </div>
                <div class="location-inputs" id="locationInputs" style="display: none;">
                  <div class="location-coords">
                    <div class="form-group">
                      <label for="latitude" class="form-label">Latitude</label>
                      <input type="number" id="latitude" name="latitude" class="form-input modern-input" step="any" placeholder="-6.2088">
                    </div>
                    <div class="form-group">
                      <label for="longitude" class="form-label">Longitude</label>
                      <input type="number" id="longitude" name="longitude" class="form-input modern-input" step="any" placeholder="106.8456">
                    </div>
                  </div>
                  <button type="button" class="btn-secondary" id="getCurrentLocation">
                    <i class="fas fa-map-marker-alt"></i> Get Current Location
                  </button>
                  <div class="map-selection-section">
                    <p class="form-help">Or select location on map:</p>
                    <div id="locationMap" style="height: 300px; width: 100%; border-radius: 0.5rem; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); margin-top: 0.5rem;"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="form-section">
              <div class="guest-mode-section">
                <label class="checkbox-wrapper">
                  <input type="checkbox" id="guestMode" class="modern-checkbox">
                  <span class="checkmark"></span>
                  Post as guest (no account required)
                </label>
                <small class="form-help">Guest stories won't appear in your profile</small>
              </div>
            </div>

            <div class="form-actions">
              <button type="button" class="btn-secondary" onclick="window.history.back()">
                <i class="fas fa-arrow-left"></i> Cancel
              </button>
              <button type="submit" class="btn-primary">
                <span class="button-text">
                  <i class="fas fa-paper-plane"></i> Share Story
                </span>
                <div class="button-loader" style="display: none;">
                  <div class="spinner"></div>
                </div>
              </button>
            </div>
          </form>
        </div>
      </main>

      <footer class="footer">
        <div class="footer-content">
          <p>&copy; 2025 Our Paths. All rights reserved.</p>
          <div class="footer-links">
            <a href="#/terms" class="footer-link">Privacy Policy</a>
            <a href="#/terms" class="footer-link">Terms of Service</a>
            <a href="#" class="footer-link">Contact Us</a>
          </div>
        </div>
      </footer>
    `;
  }

  afterRender() {
    // Check authentication for non-guest mode
    const guestModeCheckbox = document.getElementById('guestMode');
    if (!this.storiesModel.isLoggedIn()) {
      guestModeCheckbox.checked = true;
      guestModeCheckbox.disabled = true;
      this.showInfo('You are posting as a guest. Create an account to save your stories!');
    }

    this.initPhotoUpload();
    this.initCameraFeatures();
    this.initFormValidation();
    this.initLocationFeatures();
    this.initNavbar();

    // Handle form submission
    const form = document.getElementById('addStoryForm');
    form.addEventListener('submit', (e) => this.handleFormSubmit(e));
  }

  initPhotoUpload() {
    const uploadArea = document.getElementById('photoUploadArea');
    const photoInput = document.getElementById('photoInput');
    const preview = document.getElementById('photoPreview');
    const previewImage = document.getElementById('previewImage');
    const removeBtn = document.getElementById('removePhotoBtn');

    // Click to upload
    uploadArea.addEventListener('click', () => {
      photoInput.click();
    });

    // File input change
    photoInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        this.handleFileSelect(file);
      }
    });

    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
      e.preventDefault();
      uploadArea.classList.add('drag-over');
    });

    uploadArea.addEventListener('dragleave', () => {
      uploadArea.classList.remove('drag-over');
    });

    uploadArea.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadArea.classList.remove('drag-over');
      const file = e.dataTransfer.files[0];
      if (file) {
        this.handleFileSelect(file);
      }
    });

    // Remove photo
    removeBtn.addEventListener('click', () => {
      this.removePhoto();
    });
  }

  handleFileSelect(file) {
    // Validate file
    if (!file.type.startsWith('image/')) {
      this.showError('Please select a valid image file');
      return;
    }

    if (file.size > 1024 * 1024) { // 1MB
      this.showError('Image size must be less than 1MB');
      return;
    }

    this.selectedFile = file;

    // Show preview
    const preview = document.getElementById('photoPreview');
    const previewImage = document.getElementById('previewImage');
    const uploadArea = document.getElementById('photoUploadArea');

    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
    }

    this.previewUrl = URL.createObjectURL(file);
    previewImage.src = this.previewUrl;
    preview.style.display = 'block';
    uploadArea.style.display = 'none';
  }

  removePhoto() {
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
      this.previewUrl = null;
    }

    this.selectedFile = null;
    document.getElementById('photoPreview').style.display = 'none';
    document.getElementById('photoUploadArea').style.display = 'block';
    document.getElementById('photoInput').value = '';
  }

  initFormValidation() {
    const textarea = document.getElementById('description');
    const charCount = document.getElementById('charCount');

    textarea.addEventListener('input', () => {
      const count = textarea.value.length;
      charCount.textContent = count;
      charCount.style.color = count > 500 ? '#dc2626' : '#6b7280';
    });
  }

  initLocationFeatures() {
    const includeLocation = document.getElementById('includeLocation');
    const locationInputs = document.getElementById('locationInputs');
    const getCurrentLocationBtn = document.getElementById('getCurrentLocation');

    includeLocation.addEventListener('change', () => {
      locationInputs.style.display = includeLocation.checked ? 'block' : 'none';
      if (includeLocation.checked) {
        this.initMapSelection();
      } else {
        this.destroyMap();
      }
    });

    getCurrentLocationBtn.addEventListener('click', () => {
      this.getCurrentLocation();
    });
  }

  async getCurrentLocation() {
    const latInput = document.getElementById('latitude');
    const lonInput = document.getElementById('longitude');
    const button = document.getElementById('getCurrentLocation');

    if (!navigator.geolocation) {
      this.showError('Geolocation is not supported by this browser');
      return;
    }

    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Getting location...';

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000
        });
      });

      latInput.value = position.coords.latitude.toFixed(6);
      lonInput.value = position.coords.longitude.toFixed(6);

      button.innerHTML = '<i class="fas fa-check"></i> Location set!';
      setTimeout(() => {
        button.innerHTML = '<i class="fas fa-map-marker-alt"></i> Get Current Location';
        button.disabled = false;
      }, 2000);
    } catch (error) {
      this.showError('Unable to get your location. Please enter coordinates manually.');
      button.innerHTML = '<i class="fas fa-map-marker-alt"></i> Get Current Location';
      button.disabled = false;
    }
  }

  initNavbar() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('show');
      const isExpanded = navLinks.classList.contains('show');
      hamburger.setAttribute('aria-expanded', isExpanded);
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('show');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });

    // Handle logout
    const logoutBtn = document.querySelector('[aria-label="Log Out"]');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.storiesModel.clearAuthToken();
        window.location.hash = '#/login';
      });
    }

    // Handle notification button
    const notificationBtn = document.getElementById('notificationBtn');
    if (notificationBtn) {
      notificationBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.hash = '#/notifications';
      });
    }
  }

  async handleFormSubmit(e) {
    e.preventDefault();

    const description = document.getElementById('description').value.trim();
    const includeLocation = document.getElementById('includeLocation').checked;
    const guestMode = document.getElementById('guestMode').checked;
    const submitBtn = e.target.querySelector('.btn-primary');
    const buttonText = submitBtn.querySelector('.button-text');
    const buttonLoader = submitBtn.querySelector('.button-loader');

    // Validation
    if (!this.selectedFile) {
      this.showError('Please select a photo to upload');
      return;
    }

    if (!description) {
      this.showError('Please enter a description');
      return;
    }

    if (description.length > 500) {
      this.showError('Description must be less than 500 characters');
      return;
    }

    // Show loading
    buttonText.style.display = 'none';
    buttonLoader.style.display = 'block';
    submitBtn.disabled = true;

    try {
      let lat = null;
      let lon = null;

      if (includeLocation) {
        lat = parseFloat(document.getElementById('latitude').value);
        lon = parseFloat(document.getElementById('longitude').value);

        if (isNaN(lat) || isNaN(lon)) {
          throw new Error('Please enter valid coordinates or uncheck location option');
        }
      }

      let result;
      if (guestMode) {
        result = await this.storiesModel.addGuestStory(description, this.selectedFile, lat, lon);
      } else {
        result = await this.storiesModel.addStory(description, this.selectedFile, lat, lon);
      }

      // Success
      this.showSuccess('Story shared successfully!');

      // Reset form
      this.removePhoto();
      document.getElementById('description').value = '';
      document.getElementById('includeLocation').checked = false;
      document.getElementById('locationInputs').style.display = 'none';
      document.getElementById('latitude').value = '';
      document.getElementById('longitude').value = '';

      // Redirect to home after delay
      setTimeout(() => {
        window.location.hash = '#/';
      }, 2000);

    } catch (error) {
      this.showError(error.message || 'Failed to share story. Please try again.');
    } finally {
      // Hide loading
      buttonText.style.display = 'block';
      buttonLoader.style.display = 'none';
      submitBtn.disabled = false;
    }
  }

  showError(message) {
    this.showMessage(message, 'error');
  }

  showSuccess(message) {
    this.showMessage(message, 'success');
  }

  showInfo(message) {
    this.showMessage(message, 'info');
  }

  showMessage(message, type) {
    // Remove existing message
    const existing = document.querySelector('.form-message');
    if (existing) existing.remove();

    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.innerHTML = `
      <i class="fas fa-${type === 'error' ? 'exclamation-circle' : type === 'success' ? 'check-circle' : 'info-circle'}"></i>
      ${message}
    `;

    const form = document.getElementById('addStoryForm');
    form.insertBefore(messageDiv, form.firstChild);

    // Auto remove after 5 seconds
    setTimeout(() => {
      if (messageDiv.parentNode) {
        messageDiv.remove();
      }
    }, 5000);
  }

  initMapSelection() {
    const mapContainer = document.getElementById('locationMap');
    if (!mapContainer || this.map) return; // Already initialized

    // Initialize map centered on Indonesia
    this.map = L.map('locationMap').setView([-2.5489, 118.0149], 5);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    // Add draggable marker
    this.marker = L.marker([-2.5489, 118.0149], { draggable: true }).addTo(this.map);

    // Update inputs when marker is dragged
    this.marker.on('dragend', (e) => {
      const position = e.target.getLatLng();
      this.updateLocationInputs(position.lat, position.lng);
    });

    // Update marker and inputs when map is clicked
    this.map.on('click', (e) => {
      const { lat, lng } = e.latlng;
      this.marker.setLatLng([lat, lng]);
      this.updateLocationInputs(lat, lng);
    });

    // Set initial position in inputs
    this.updateLocationInputs(-2.5489, 118.0149);
  }

  updateLocationInputs(lat, lng) {
    const latInput = document.getElementById('latitude');
    const lonInput = document.getElementById('longitude');

    latInput.value = lat.toFixed(6);
    lonInput.value = lng.toFixed(6);
  }

  destroyMap() {
    if (this.map) {
      this.map.remove();
      this.map = null;
      this.marker = null;
    }
  }

  initCameraFeatures() {
    const cameraBtn = document.getElementById('cameraBtn');
    const cameraModal = document.getElementById('cameraModal');
    const cameraCloseBtn = document.getElementById('cameraCloseBtn');
    const cameraCaptureBtn = document.getElementById('cameraCaptureBtn');
    const cameraCancelBtn = document.getElementById('cameraCancelBtn');
    const cameraRetakeBtn = document.getElementById('cameraRetakeBtn');
    const cameraUseBtn = document.getElementById('cameraUseBtn');

    // Open camera modal
    cameraBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.startCamera();
    });

    // Close camera modal
    cameraCloseBtn.addEventListener('click', () => {
      this.closeCamera();
    });

    cameraCancelBtn.addEventListener('click', () => {
      this.closeCamera();
    });

    // Capture photo
    cameraCaptureBtn.addEventListener('click', () => {
      this.capturePhoto();
    });

    // Retake photo
    cameraRetakeBtn.addEventListener('click', () => {
      this.showVideoMode();
    });

    // Use captured photo
    cameraUseBtn.addEventListener('click', () => {
      this.useCapturedPhoto();
    });

    // Close modal when clicking outside
    cameraModal.addEventListener('click', (e) => {
      if (e.target === cameraModal) {
        this.closeCamera();
      }
    });
  }

  async startCamera() {
    const cameraModal = document.getElementById('cameraModal');
    const video = document.getElementById('cameraVideo');

    try {
      // Stop any existing stream
      if (this.stream) {
        this.stream.getTracks().forEach(track => track.stop());
      }

      // Get camera stream
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: this.currentFacingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });

      video.srcObject = this.stream;
      cameraModal.style.display = 'flex';

    } catch (error) {
      console.error('Error accessing camera:', error);
      this.showError('Unable to access camera. Please check permissions or try uploading a file instead.');
    }
  }

  async switchCamera() {
    this.currentFacingMode = this.currentFacingMode === 'user' ? 'environment' : 'user';
    await this.startCamera();
  }

  capturePhoto() {
    const video = document.getElementById('cameraVideo');
    const canvas = document.getElementById('cameraCanvas');
    const context = canvas.getContext('2d');

    // Set canvas size to video size
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Compress image to fit under 1MB with progressive resizing
    const maxSize = 1024 * 1024; // 1MB
    let quality = 0.8;
    let scale = 1.0; // Start with full size
    let blob;

    const compressImage = () => {
      // Calculate new dimensions if needed
      const newWidth = Math.floor(canvas.width * scale);
      const newHeight = Math.floor(canvas.height * scale);

      // Create a temporary canvas for resizing
      const tempCanvas = document.createElement('canvas');
      const tempContext = tempCanvas.getContext('2d');
      tempCanvas.width = newWidth;
      tempCanvas.height = newHeight;

      // Draw scaled image
      tempContext.drawImage(canvas, 0, 0, newWidth, newHeight);

      tempCanvas.toBlob((newBlob) => {
        blob = newBlob;
        if (blob.size > maxSize) {
          if (quality > 0.1) {
            // First try reducing quality
            quality -= 0.1;
            compressImage();
          } else if (scale > 0.5) {
            // If quality is too low, reduce size
            scale -= 0.1;
            quality = 0.8; // Reset quality for new size
            compressImage();
          } else {
            // Final fallback
            this.capturedBlob = blob;
            this.showCapturePreview(tempCanvas.toDataURL('image/jpeg', quality));
          }
        } else {
          this.capturedBlob = blob;
          this.showCapturePreview(tempCanvas.toDataURL('image/jpeg', quality));
        }
      }, 'image/jpeg', quality);
    };

    compressImage();
  }

  showCapturePreview(dataUrl) {
    const video = document.getElementById('cameraVideo');
    const preview = document.getElementById('cameraPreview');
    const title = document.getElementById('cameraTitle');
    const captureBtn = document.getElementById('cameraCaptureBtn');
    const retakeBtn = document.getElementById('cameraRetakeBtn');
    const useBtn = document.getElementById('cameraUseBtn');

    // Hide video, show preview
    video.style.display = 'none';
    preview.src = dataUrl;
    preview.style.display = 'block';

    // Update UI
    title.textContent = 'Preview Photo';
    captureBtn.style.display = 'none';
    retakeBtn.style.display = 'inline-block';
    useBtn.style.display = 'inline-block';
  }

  showVideoMode() {
    const video = document.getElementById('cameraVideo');
    const preview = document.getElementById('cameraPreview');
    const title = document.getElementById('cameraTitle');
    const captureBtn = document.getElementById('cameraCaptureBtn');
    const retakeBtn = document.getElementById('cameraRetakeBtn');
    const useBtn = document.getElementById('cameraUseBtn');

    // Hide preview, show video
    preview.style.display = 'none';
    video.style.display = 'block';

    // Update UI
    title.textContent = 'Take Photo';
    captureBtn.style.display = 'inline-block';
    retakeBtn.style.display = 'none';
    useBtn.style.display = 'none';
  }

  useCapturedPhoto() {
    // Create file from blob
    const file = new File([this.capturedBlob], `capture-${Date.now()}.jpg`, { type: 'image/jpeg' });

    // Use existing file handling
    this.handleFileSelect(file);

    // Close modal
    this.closeCamera();
  }

  closeCamera() {
    const cameraModal = document.getElementById('cameraModal');

    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }

    cameraModal.style.display = 'none';
  }

  destroy() {
    // Cleanup
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
    }
    this.destroyMap();
    this.closeCamera();
  }
}

export default AddStoryPage;
