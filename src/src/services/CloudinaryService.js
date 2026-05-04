import axios from 'axios';

const CLOUDINARY_UPLOAD_URL = `https://api.cloudinary.com/v1_1/dosaz9hwm/upload`;

class CloudinaryService {
  uploadImage(request) {
    return axios.post(CLOUDINARY_UPLOAD_URL, request);
  }

  uploadMultipleImages(request) {
    const promises = [];
    const imageUrls = [];
  
    for (const [key, value] of request.entries()) {
      if (key.startsWith('file-')) {
        const uploadRequest = new FormData();
        uploadRequest.append('file', value);
        uploadRequest.append('upload_preset', 'FunshopDz');
        uploadRequest.append('folder', 'E-commerce');
        promises.push(this.uploadImage(uploadRequest));
      }
    }
  
    return Promise.all(promises)
      .then((responses) => {
        responses.forEach((response) => {
          imageUrls.push(response.data.secure_url);
        });
        return imageUrls;
      });
  }
  
}

export default new CloudinaryService();
