const maxInputBytes = 20 * 1024 * 1024
const maxEncodedLength = 600 * 1024
const supportedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif']

export async function preparePhoto(file) {
  if (file.type && !supportedTypes.includes(file.type)) {
    throw new Error('Choose a JPG, PNG, WebP, or AVIF photo.')
  }
  if (file.size > maxInputBytes) throw new Error('Choose a photo smaller than 20 MB.')
  const bytes = await file.arrayBuffer().catch(() => {
    throw new Error('Your device could not read this photo. If it is stored online, download it or select “Always keep on this device”, then choose it again.')
  })
  const photo = await createImageBitmap(new Blob([bytes], { type: file.type })).catch(() => {
    throw new Error('This image could not be decoded. Open it in your photo app, save a new JPG or PNG copy, and try that copy.')
  })
  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    if (!context) throw new Error('This browser could not prepare the photo.')
    for (const maxSide of [1600, 1200, 900, 650]) {
      const scale = Math.min(1, maxSide / Math.max(photo.width, photo.height))
      canvas.width = Math.max(1, Math.round(photo.width * scale))
      canvas.height = Math.max(1, Math.round(photo.height * scale))
      context.drawImage(photo, 0, 0, canvas.width, canvas.height)
      const image = canvas.toDataURL('image/webp', 0.82)
      const prefix = 'data:image/webp;base64,'
      if (image.startsWith(prefix) && image.length <= maxEncodedLength + prefix.length) {
        return image.slice(prefix.length)
      }
    }
    throw new Error('This browser could not prepare the photo for upload.')
  } finally {
    photo.close()
  }
}
