// Central configuration file for Yash Turf.
// Update business details, pricing, and contact info here — used across the entire app.

export const siteConfig = {
  name: 'Yash Turf',
  tagline: 'Book Your Cricket Turf Instantly',
  description:
    'Premium cricket turf booking in Kakkalur, Tiruvallur. Flexible 30-minute slot booking, instant confirmation, and a professional playing experience.',
  phone: '9003513515',
  phoneDisplay: '90035 13515',
  instagram: 'https://www.instagram.com/yash_cricket_turf',
  instagramHandle: '@yash_cricket_turf',
  address: {
    line1: '175, Kunguma Poo St,',
    line2: 'Poonga Nagar, Kakkalur,',
    line3: 'Tiruvallur, Tamil Nadu 602001',
    full: '175, Kunguma Poo St, Poonga Nagar, Kakkalur, Tiruvallur, Tamil Nadu 602001',
  },
  mapEmbedUrl:
    'https://www.google.com/maps?q=175+Kunguma+Poo+St,+Poonga+Nagar,+Kakkalur,+Tiruvallur,+Tamil+Nadu+602001&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=175+Kunguma+Poo+St+Poonga+Nagar+Kakkalur+Tiruvallur+Tamil+Nadu+602001',
  sport: 'Cricket',

  // Pricing config — automatically applied based on day type & time of booking.
  pricing: {
    weekday: {
      day: { start: '06:00', end: '18:00', rate: 400 },
      night: { start: '18:00', end: '24:00', rate: 500 },
    },
    weekend: {
      day: { start: '06:00', end: '18:00', rate: 500 },
      night: { start: '18:00', end: '24:00', rate: 600 },
    },
  },

  operatingHours: { open: '05:00', close: '24:00' },
  slotIntervalMinutes: 30,

  commonSlots: {
    morning: ['5:00 - 7:00', '7:00 - 9:00', '9:00 - 11:00'],
    evening: ['3:00 - 5:00', '5:00 - 7:00', '7:00 - 9:00', '9:00 - 11:00', '11:00 - 1:00'],
  },

  amenities: [
    { label: 'Parking', icon: 'ParkingCircle' },
    { label: 'Flood Lights', icon: 'Lightbulb' },
    { label: 'Drinking Water', icon: 'GlassWater' },
    { label: 'Washroom', icon: 'ShowerHead' },
    { label: 'Seating', icon: 'Armchair' },
    { label: 'Power Backup', icon: 'BatteryCharging' },
    { label: 'Cricket Nets', icon: 'Fence' },
  ],

  features: [
    {
      title: 'Easy Booking',
      desc: 'Book your slot in under a minute with our simple, intuitive flow.',
      icon: 'CalendarCheck2',
    },
    {
      title: 'Affordable Pricing',
      desc: 'Transparent, fair pricing with no hidden charges — ever.',
      icon: 'IndianRupee',
    },
    {
      title: '30-Minute Slot Booking',
      desc: 'Book exactly the duration you need, down to the half hour.',
      icon: 'Clock3',
    },
    {
      title: 'Instant Confirmation',
      desc: 'Get your booking ID and confirmation the moment you pay.',
      icon: 'BadgeCheck',
    },
    {
      title: 'Premium Experience',
      desc: 'Professional-grade turf, lighting, and facilities for serious cricket.',
      icon: 'Sparkles',
    },
  ],

  rules: [
    'Sports shoes are mandatory on the turf',
    'Smoking is strictly prohibited',
    'Please respect your booked time slot',
    'Outside alcohol is not allowed',
    'Maintain cleanliness on and around the turf',
  ],

  reviews: [
    { name: 'Arun Kumar', initials: 'AK', rating: 5, text: 'Best turf near Tiruvallur. Excellent lighting for night games and the pitch quality is top notch.' },
    { name: 'Vignesh S', initials: 'VS', rating: 5, text: 'Booking was super smooth and the ground staff are very helpful. Highly recommend for weekend matches.' },
    { name: 'Karthik R', initials: 'KR', rating: 4, text: 'Great facility with good parking and washroom access. Will definitely book again.' },
    { name: 'Dinesh M', initials: 'DM', rating: 5, text: 'Loved the flexible slot timing — booked exactly 2.5 hours for our tournament practice.' },
  ],

  otp: {
    validCode: '111111',
    length: 6,
    resendSeconds: 30,
  },
};

export default siteConfig;
