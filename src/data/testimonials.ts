// Gerçek salon yorumları. Boş kaldığı sürece sitede bu bölüm görünmez.
// Örnek: { name: 'Ayşe K.', salon: 'X Güzellik', city: 'Antakya', device: 'İLUMAX', text: 'Kurulum aynı gün yapıldı...' }
// Yalnızca izin alınmış gerçek yorumları ekleyin.
export type Testimonial = { name: string; salon: string; city: string; device?: string; text: string };
export const testimonials: Testimonial[] = [];
