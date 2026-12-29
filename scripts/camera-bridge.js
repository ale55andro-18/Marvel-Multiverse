import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

window.marvelChooseNativePhoto = async function () {
  const photo = await Camera.getPhoto({
    quality: 90,
    allowEditing: false,
    resultType: CameraResultType.Uri,
    source: CameraSource.Photos
  });

  if (!photo.webPath) throw new Error('La galleria non ha restituito la foto.');
  const response = await fetch(photo.webPath);
  if (!response.ok) throw new Error('Non riesco a leggere la foto selezionata.');
  const blob = await response.blob();
  const mime = blob.type || (photo.format ? 'image/' + photo.format : 'image/jpeg');
  const extension = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
  const file = new File([blob], 'foto-galleria-' + Date.now() + '.' + extension, { type: mime });

  if (typeof window.openCrop !== 'function') {
    throw new Error('La schermata di ritaglio non è pronta. Riprova.');
  }
  window.openCrop(file);
};
