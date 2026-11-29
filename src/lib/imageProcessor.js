/**
 * Utilidad de procesamiento y optimización de imágenes en el navegador.
 * Convierte cualquier formato (JPEG, PNG, HEIC de móvil) a WebP optimizado
 * recortando en modo 'cover' a las dimensiones exactas solicitadas.
 */

export const processImageToWebP = (file, targetWidth = 500, targetHeight = 500, quality = 0.88) => {
  return new Promise((resolve, reject) => {
    if (!file) {
      return reject(new Error('No file provided'));
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = targetWidth;
          canvas.height = targetHeight;
          const ctx = canvas.getContext('2d');

          // Suavizado de bordes de alta calidad
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';

          // Fondo blanco por defecto para PNGs transparentes
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, targetWidth, targetHeight);

          // Escala object-fit: cover centrada
          const hRatio = targetWidth / img.width;
          const vRatio = targetHeight / img.height;
          const ratio = Math.max(hRatio, vRatio);
          const centerShiftX = (targetWidth - img.width * ratio) / 2;
          const centerShiftY = (targetHeight - img.height * ratio) / 2;

          ctx.drawImage(
            img,
            0,
            0,
            img.width,
            img.height,
            centerShiftX,
            centerShiftY,
            img.width * ratio,
            img.height * ratio
          );

          // Exportar en formato WebP nativo
          const webpDataUrl = canvas.toDataURL('image/webp', quality);
          resolve({
            dataUrl: webpDataUrl,
            width: targetWidth,
            height: targetHeight,
            format: 'webp',
            originalName: file.name,
            originalSize: file.size,
          });
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => reject(new Error('Error al cargar la imagen seleccionada'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Error al leer el archivo desde el dispositivo'));
    reader.readAsDataURL(file);
  });
};
