export function unsplashPhoto(id, { w = 560, h = 760, crop = 'faces,center' } = {}) {
  return `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&crop=${crop}&q=70&auto=format`
}
