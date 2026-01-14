

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { doctors as staticDoctors, products as staticProducts, testimonials as staticTestimonials } from '../data';

// --- Type Definitions ---
interface ApiHeroData {
    id: number;
    background_image: string;
    title: string;
    description: string;
    subtitle?: string; // Fallback for old API field
    button1_text: string;
    button1_link: string;
    button2_text: string;
    button2_link: string;
}

interface ApiAboutData {
  id: number;
  title: string;
  description: string;
  image: string;
}

interface ApiWhyChooseUsData {
  id: number;
  title: string;
  point1_title: string;
  point1_desc: string;
  point2_title: string;
  point2_desc: string;
  point3_title: string;
  point3_desc: string;
  point4_title: string;
  point4_desc: string;
}

interface ApiBestTreatment {
  id: number;
  name: string;
  image: string;
  section_title: string;
  section_desc: string;
}

interface ApiPersonalizedCare {
    id: number;
    title: string;
    description: string;
    background_image: string;
    button_text: string;
    button_link: string;
}

interface ApiPopularTreatment {
  id: number;
  name: string;
  description: string;
  image: string;
  button_text: string;
  button_link: string;
  section_title: string;
  section_desc: string;
}

interface ApiDoctor {
  id: number;
  name: string;
  image: string;
  specialization: string;
  title_prefix: string;
  section_title: string;
  section_desc: string;
}

interface ApiHomeProduct {
    id: number;
    name: string;
    description: string;
    image: string;
    section_title: string;
    section_desc: string;
}

interface ApiHomeTreatment {
  id: number;
  name: string;
  image: string;
  description: string;
  section_title: string;
  section_desc: string;
}

interface ApiClinicLocation {
  id: number;
  section_title: string;
  section_desc: string;
  branch_name: string;
  address: string;
  phone: string;
  map_link: string;
  map_embed: string; // This is an iframe string
}

interface ApiReview {
  review_id: number;
  username: string;
  comment: string;
  photo_url: string;
  rating: number;
}

interface ApiAllTreatment {
  id: number;
  treatment_name: string;
}


interface DisplayDoctor {
    id: number | string;
    fullName: string;
    specialization: string;
    imageUrl: string;
}

interface DisplayProduct {
    id: number | string;
    name: string;
    imageUrl: string;
    description: string;
    detailUrl: string;
}

interface DisplayHomeTreatment {
    id: number | string;
    name: string;
    imageUrl: string;
    description: string;
    detailUrl: string;
}

interface DisplayPersonalizedCare {
    id: number;
    title: string;
    description: string;
    imageUrl: string;
    buttonText: string;
    buttonLink: string;
}

interface DisplayClinicLocation {
  section_title: string;
  section_desc: string;
  address: string;
  phone: string;
  map_link: string;
  map_embed_src: string;
  branch_name: string;
}

interface DisplayTestimonial {
  id: number | string;
  name: string;
  quote: string;
  imageUrl: string;
  rating: number;
}


interface HomePageData {
  hero: ApiHeroData | null;
  about: {
    title: string;
    description: string;
    image: string;
  };
  whyChooseUs: {
    title: string;
    points: {
      title: string;
      description: string;
    }[];
  };
  bestTreatments: {
    title: string;
    description: string;
    treatments: {
      id: number;
      name: string;
      imageUrl: string;
    }[];
  };
  personalizedCare: DisplayPersonalizedCare | null;
  popularTreatments: ApiPopularTreatment[];
  doctors: {
    title: string;
    description: string;
    doctorList: DisplayDoctor[];
  };
  products: {
      title: string;
      description: string;
      productList: DisplayProduct[];
  };
  homeTreatments: {
      title: string;
      description: string;
      treatmentList: DisplayHomeTreatment[];
  };
  clinicLocation: DisplayClinicLocation | null;
  testimonials: DisplayTestimonial[];
}

// --- Fallback Data ---
const fallbackPersonalizedCare: DisplayPersonalizedCare = 
    {
        id: 1,
        title: "Personalized Care for Your Skin and Smile",
        description: "Kami percaya setiap individu itu unik. Oleh karena itu, kami merancang setiap perawatan secara personal untuk memberikan hasil terbaik yang sesuai dengan kondisi dan kebutuhan Anda.",
        imageUrl: "https://images.unsplash.com/photo-1522383225653-f5974c3d46d3?q=80&w=2070&auto=format&fit=crop",
        buttonText: "Buat Janji Konsultasi",
        buttonLink: "/contact",
    };

const fallbackPopularTreatments: ApiPopularTreatment[] = [
  {
    id: 1,
    name: "Facial Care",
    description: "Rejuvenate your skin with our signature facial care.",
    image: "https://images.unsplash.com/photo-1598556153316-72420b82a728?q=80&w=800&auto=format&fit=crop",
    button_text: "Details",
    button_link: "/treatments",
    section_title: "Jelajahi Treatment Populer",
    section_desc: "Berikut adalah perawatan kami yang paling dicari untuk kesehatan Anda."
  },
  {
    id: 2,
    name: "Teeth Whitening",
    description: "Brighten your smile with our professional teeth whitening.",
    image: "https://images.unsplash.com/photo-1606214242691-344075b2ba39?q=80&w=800&auto=format&fit=crop",
    button_text: "Details",
    button_link: "/treatments",
    section_title: "Jelajahi Treatment Populer",
    section_desc: "Berikut adalah perawatan kami yang paling dicari untuk kesehatan Anda."
  },
  {
    id: 3,
    name: "Chemical Peeling",
    description: "Improve skin texture and tone with a customized chemical peel.",
    image: "https://images.unsplash.com/photo-1620916566398-39f168a2d0c1?q=80&w=800&auto=format&fit=crop",
    button_text: "Details",
    button_link: "/treatments",
    section_title: "Jelajahi Treatment Populer",
    section_desc: "Berikut adalah perawatan kami yang paling dicari untuk kesehatan Anda."
  }
];

const fallbackDoctorsData: HomePageData['doctors'] = {
    title: 'Meet Our Expert Doctors',
    description: 'Our team of dedicated and experienced professionals is here to provide you with the best care possible.',
    doctorList: staticDoctors.map(doc => ({
        id: doc.id,
        fullName: doc.name,
        specialization: doc.specialty,
        imageUrl: doc.imageUrl,
    }))
};

const fallbackProductsData: HomePageData['products'] = {
    title: 'Produk Unggulan Kami',
    description: 'Temukan produk perawatan kulit terbaik yang kami formulasikan secara khusus.',
    productList: staticProducts.slice(0, 4).map(p => ({
        id: p.id,
        name: p.name,
        imageUrl: p.imageUrl,
        description: p.description,
        detailUrl: '/products'
    }))
};

const fallbackHomeTreatmentsData: HomePageData['homeTreatments'] = {
    title: 'Perawatan Pilihan Terbaik',
    description: 'Explore our range of professional treatments for skin and wellness.',
    treatmentList: [
        { id: 1, name: 'Facial Therapy', imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop', description: 'Rejuvenate your skin with our signature facial therapy.', detailUrl: '/treatments' },
        { id: 2, name: 'Teeth Whitening', imageUrl: 'https://images.unsplash.com/photo-1629904853716-f0bc54eea481?q=80&w=800&auto=format&fit=crop', description: 'Brighten your smile with our professional teeth whitening service.', detailUrl: '/treatments' },
        { id: 3, name: 'Hair Care Treatment', imageUrl: 'https://images.unsplash.com/photo-1560365163-3e8d64a762ef?q=80&w=800&auto=format&fit=crop', description: 'Strengthen and nourish your hair with our advanced hair care treatments.', detailUrl: '/treatments' },
        { id: 4, name: 'Massage Therapy', imageUrl: 'https://images.unsplash.com/photo-1617935521798-b5bdda7b0376?q=80&w=800&auto=format&fit=crop', description: 'Relax and rejuvenate your body with our massage therapies.', detailUrl: '/treatments' },
    ]
};

const fallbackClinicLocationData: DisplayClinicLocation = {
    section_title: 'Lokasi Klinik Kami',
    section_desc: 'Temukan cabang kami dan nikmati pelayanan terbaik dari para ahli kami.',
    branch_name: 'D&D Clinic Pangkalpinang',
    address: 'Jl. Jenderal Sudirman No. 123, Gabek, Pangkalpinang, Kepulauan Bangka Belitung 33111',
    phone: '081211112222',
    map_link: 'https://maps.app.goo.gl/B4jW4rGj8Kj7hCjY6',
    map_embed_src: `https://maps.google.com/maps?q=${encodeURIComponent('Jl. Jenderal Sudirman No. 123, Gabek, Pangkalpinang, Kepulauan Bangka Belitung 33111')}&t=&z=15&ieUTF8&iwloc=&output=embed`
};

const fallbackTestimonialsData: DisplayTestimonial[] = staticTestimonials.map((t) => ({
    id: t.id,
    name: t.name,
    quote: t.quote,
    imageUrl: t.imageUrl,
    rating: 5,
}));


// --- Main Component ---
const Home: React.FC = () => {
  // --- URL Helper ---
  const createFullImageUrl = (path: string, baseUrl: string): string => {
    if (!path) return '';
    try {
        // Handles both absolute URLs and relative paths
        return new URL(path, baseUrl).href;
    } catch (e) {
        return path;
    }
  };

  // --- Fallback & Static Data ---
  const fallbackData: HomePageData = {
    hero: {
        id: 1,
        background_image: 'https://images.adsttc.com/media/images/646b/488c/42f1/0874/616b/98a7/slideshow/baftar-dermatology-clinic-asnow-design-and-construct_16.jpg?1684752540',
        title: 'Welcome to Dermaluv, Dentaluv clinic',
        description: 'Your one-stop solution for premium skin and dental care. Discover your true radiance with us.',
        button1_text: 'OUR TREATMENTS',
        button1_link: '/treatments',
        button2_text: 'BOOK NOW',
        button2_link: '/contact',
    },
    about: {
      title: 'Tentang Dermaluv & Dentaluv',
      description: 'Dermaluv & Dentaluv adalah klinik kecantikan terintegrasi yang menyediakan perawatan kulit (Dermaluv) dan gigi (Dentaluv) di bawah satu atap. Kami berkomitmen untuk memberikan pelayanan terbaik bagi para klien.\n\nDengan cabang di Pangkalpinang dan Kebumen, kami hadir untuk memenuhi segala kebutuhan estetika wajah, kulit, dan senyum Anda.\n\nDermaluv & Dentaluv mengutamakan keamanan dan kualitas. Peralatan yang kami gunakan sudah terdaftar di Kemenkes, dan produk yang digunakan juga sudah BPOM, sehingga klien tidak perlu ragu untuk melakukan perawatan di klinik kami.\n\nTim dokter kami terdiri dari para ahli di bidang dermatologi dan kedokteran gigi yang terus memperbaharui pengetahuan mereka untuk memberikan hasil perawatan yang terbukti secara klinis.',
      image: 'https://ik.imagekit.io/rlfrjbznm/Screenshot%202025-09-11%20131440.png?updatedAt=1757659071932'
    },
    whyChooseUs: {
      title: 'Mengapa Memilih Kami?',
      points: [
        { title: 'Professional Team', description: 'Our team consists of certified and experienced doctors and therapists.' },
        { title: 'Advanced Technology', description: 'We use the latest and safest technology for all our treatments.' },
        { title: 'Guaranteed Safety', description: 'All products and procedures are certified and clinically tested for your safety.' },
        { title: 'Personalized Service', description: 'We provide consultations and treatments tailored to your unique needs.' },
      ]
    },
    bestTreatments: {
      title: 'Treatment Unggulan Kami',
      description: 'Kami menawarkan berbagai solusi perawatan yang dirancang khusus untuk setiap kebutuhan kulit dan gigi Anda.',
      treatments: [
        { id: 1, name: 'Pico Laser Shoot', imageUrl: 'https://images.unsplash.com/photo-1512290746436-39a3f295eb5d?q=80&w=800&auto=format&fit=crop' },
        { id: 2, name: 'Laser Teeth Whitening', imageUrl: 'https://images.unsplash.com/photo-1629904853716-f0bc54eea481?q=80&w=800&auto=format&fit=crop' },
        { id: 3, name: 'PRP - Platelet Rich Plasma', imageUrl: 'https://images.unsplash.com/photo-1631214524022-2612b704c44f?q=80&w=800&auto=format&fit=crop' },
      ]
    },
    personalizedCare: fallbackPersonalizedCare,
    popularTreatments: fallbackPopularTreatments,
    doctors: fallbackDoctorsData,
    products: fallbackProductsData,
    homeTreatments: fallbackHomeTreatmentsData,
    clinicLocation: fallbackClinicLocationData,
    testimonials: fallbackTestimonialsData,
  };

  // --- State ---
  const [data, setData] = useState<HomePageData>(fallbackData);
  const [loading, setLoading] = useState(true);

  // --- Data Fetching ---
  useEffect(() => {
    const fetchPageData = async () => {
      setLoading(true);
      const apiBaseUrl = 'https://api-ddc.bizpro.my.id';
      const proxyUrl = 'https://cors.eu.org/';
      
      const endpoints = {
        hero: `${proxyUrl}${apiBaseUrl}/api/home_hero_section/`,
        about: `${proxyUrl}${apiBaseUrl}/api/home_about_section/`,
        whyChooseUs: `${proxyUrl}${apiBaseUrl}/api/home_why_choose_us/`,
        bestTreatments: `${proxyUrl}${apiBaseUrl}/api/home_best_treatments/`,
        personalizedCare: `${proxyUrl}${apiBaseUrl}/api/home_personalized_care/`,
        popularTreatments: `${proxyUrl}${apiBaseUrl}/api/home_popular_treatments/`,
        doctors: `${proxyUrl}${apiBaseUrl}/api/home_doctors/`,
        products: `${proxyUrl}${apiBaseUrl}/api/home_products/`,
        homeTreatments: `${proxyUrl}${apiBaseUrl}/api/home_treatments/`,
        clinicLocations: `${proxyUrl}${apiBaseUrl}/api/home_clinic_locations/`,
        reviews: `${proxyUrl}${apiBaseUrl}/api/home_reviews/`,
        allTreatments: `${proxyUrl}${apiBaseUrl}/api/treatment/`,
      };

      const [heroResult, aboutResult, whyChooseUsResult, bestTreatmentsResult, personalizedCareResult, popularTreatmentsResult, doctorsResult, productsResult, homeTreatmentsResult, clinicLocationsResult, reviewsResult, allTreatmentsResult] = await Promise.allSettled(
        Object.values(endpoints).map(url => fetch(url))
      );

      // Start with a deep copy of fallback data. We will replace sections with live data if successful.
      const loadedData: HomePageData = JSON.parse(JSON.stringify(fallbackData));

      // Process All Treatments first to create a lookup map
      const treatmentNameToIdMap = new Map<string, string>();
      if (allTreatmentsResult.status === 'fulfilled' && allTreatmentsResult.value.ok) {
          try {
              const allTreatmentsData: ApiAllTreatment[] = await allTreatmentsResult.value.json();
              if (Array.isArray(allTreatmentsData)) {
                  allTreatmentsData.forEach(t => {
                      treatmentNameToIdMap.set(t.treatment_name.trim(), String(t.id));
                  });
              }
          } catch (e) {
              console.error('Error creating treatment ID map:', e);
          }
      }

      // Process Hero Section
      if (heroResult.status === 'fulfilled' && heroResult.value.ok) {
        try {
            const result = await heroResult.value.json();
            if (result.success && Array.isArray(result.data) && result.data.length > 0) {
                const heroFromApi: ApiHeroData = result.data[0];
                loadedData.hero = { 
                  ...heroFromApi, 
                  description: heroFromApi.description || heroFromApi.subtitle || '', // Use new 'description' field, fallback to old 'subtitle' field
                  background_image: createFullImageUrl(heroFromApi.background_image, apiBaseUrl) 
                };
            }
        } catch (e) { console.error('Error parsing Hero section JSON:', e); }
      }
      
      // Process About Section
      if (aboutResult.status === 'fulfilled' && aboutResult.value.ok) {
        try {
            const result = await aboutResult.value.json();
            if (result.success && Array.isArray(result.data) && result.data.length > 0) {
              const aboutFromApi = result.data[0];
              loadedData.about = {
                  title: aboutFromApi.title,
                  description: aboutFromApi.description,
                  image: createFullImageUrl(aboutFromApi.image, apiBaseUrl),
              };
            }
        } catch (e) { console.error('Error parsing About section JSON:', e); }
      }

      // Process Why Choose Us
      if (whyChooseUsResult.status === 'fulfilled' && whyChooseUsResult.value.ok) {
        try {
            const whyResultJson = await whyChooseUsResult.value.json();
            if (whyResultJson.success && Array.isArray(whyResultJson.data) && whyResultJson.data.length > 0) {
                const apiWhyData: ApiWhyChooseUsData[] = whyResultJson.data;
                const whyFromApi = apiWhyData[0];
                loadedData.whyChooseUs = {
                    title: whyFromApi.title,
                    points: [
                        { title: whyFromApi.point1_title, description: whyFromApi.point1_desc },
                        { title: whyFromApi.point2_title, description: whyFromApi.point2_desc },
                        { title: whyFromApi.point3_title, description: whyFromApi.point3_desc },
                        { title: whyFromApi.point4_title, description: whyFromApi.point4_desc },
                    ]
                };
            }
        } catch (e) { console.error('Error parsing Why Choose Us section JSON:', e); }
      }

      // Process Best Treatments
      if (bestTreatmentsResult.status === 'fulfilled' && bestTreatmentsResult.value.ok) {
        try {
            const result = await bestTreatmentsResult.value.json();
            if (result && result.success && Array.isArray(result.data) && result.data.length > 0) {
                const apiBestData: ApiBestTreatment[] = result.data;
                loadedData.bestTreatments = {
                    title: apiBestData[0].section_title.trim(),
                    description: apiBestData[0].section_desc,
                    treatments: apiBestData.map(t => ({ id: t.id, name: t.name, imageUrl: createFullImageUrl(t.image, apiBaseUrl) }))
                };
            }
        } catch (e) { console.error('Error parsing Best Treatments section JSON:', e); }
      }

      // Process Personalized Care
      if (personalizedCareResult.status === 'fulfilled' && personalizedCareResult.value.ok) {
        try {
            const apiResponse = await personalizedCareResult.value.json();
            if (apiResponse && apiResponse.success && Array.isArray(apiResponse.data) && apiResponse.data.length > 0) {
                const careItem: ApiPersonalizedCare = apiResponse.data[0];
                loadedData.personalizedCare = {
                    id: careItem.id,
                    title: careItem.title,
                    description: careItem.description,
                    imageUrl: createFullImageUrl(careItem.background_image, apiBaseUrl),
                    buttonText: careItem.button_text,
                    buttonLink: careItem.button_link,
                };
            }
        } catch (e) { console.error('Error parsing Personalized Care section JSON:', e); }
      }

      // Process Popular Treatments
      if (popularTreatmentsResult.status === 'fulfilled' && popularTreatmentsResult.value.ok) {
        try {
            const result = await popularTreatmentsResult.value.json();
            if (result.success && Array.isArray(result.data) && result.data.length > 0) {
                const apiPopularData: ApiPopularTreatment[] = result.data;
                loadedData.popularTreatments = apiPopularData.map(t => ({
                    ...t,
                    id: treatmentNameToIdMap.get(t.name.trim()) ? Number(treatmentNameToIdMap.get(t.name.trim())) : t.id,
                    image: createFullImageUrl(t.image, apiBaseUrl),
                }));
            }
        } catch (e) { console.error('Error parsing Popular Treatments section JSON:', e); }
      }

      // Process Doctors
      if (doctorsResult.status === 'fulfilled' && doctorsResult.value.ok) {
        try {
            const apiResponse = await doctorsResult.value.json();
            if (apiResponse && apiResponse.success && Array.isArray(apiResponse.data) && apiResponse.data.length > 0) {
                const apiDoctorsData: ApiDoctor[] = apiResponse.data;
                loadedData.doctors = {
                    title: apiDoctorsData[0].section_title || fallbackData.doctors.title,
                    description: apiDoctorsData[0].section_desc || fallbackData.doctors.description,
                    doctorList: apiDoctorsData.map((doc: ApiDoctor) => ({
                        id: doc.id,
                        fullName: `${doc.title_prefix} ${doc.name}`,
                        specialization: doc.specialization,
                        imageUrl: createFullImageUrl(doc.image, apiBaseUrl),
                    }))
                };
            } else {
                console.warn("Home page 'doctors' API response was not successful or data is not an array. Using fallback.", apiResponse);
            }
        } catch (e) { 
            console.error('Error parsing Doctors section JSON:', e); 
        }
      }

      // Process Featured Products
      if (productsResult.status === 'fulfilled' && productsResult.value.ok) {
        try {
            const result = await productsResult.value.json();
            if (result.success && Array.isArray(result.data) && result.data.length > 0) {
                const apiProductsData: ApiHomeProduct[] = result.data;
                loadedData.products = {
                    title: apiProductsData[0].section_title || 'Produk Unggulan Kami',
                    description: apiProductsData[0].section_desc || 'Temukan produk perawatan kulit terbaik.',
                    productList: apiProductsData.map(prod => ({
                        id: prod.id,
                        name: prod.name,
                        imageUrl: createFullImageUrl(prod.image, apiBaseUrl),
                        description: prod.description,
                        detailUrl: '/products'
                    }))
                };
            }
        } catch (e) { console.error('Error parsing Featured Products section JSON:', e); }
      }
      
      // Process Home Treatments
      if (homeTreatmentsResult.status === 'fulfilled' && homeTreatmentsResult.value.ok) {
        try {
            const result = await homeTreatmentsResult.value.json();
            if (result && result.success && Array.isArray(result.data) && result.data.length > 0) {
                const apiHomeTreatmentsData: ApiHomeTreatment[] = result.data;
                loadedData.homeTreatments = {
                    title: apiHomeTreatmentsData[0].section_title,
                    description: apiHomeTreatmentsData[0].section_desc,
                    treatmentList: apiHomeTreatmentsData.map(treat => {
                        const treatmentId = treatmentNameToIdMap.get(treat.name.trim());
                        return {
                            id: treat.id,
                            name: treat.name,
                            imageUrl: createFullImageUrl(treat.image, apiBaseUrl),
                            description: treat.description,
                            detailUrl: treatmentId ? `/treatments/${treatmentId}` : '/treatments'
                        };
                    })
                };
            }
        } catch (e) { console.error('Error parsing Home Treatments section JSON:', e); }
      }
      
      // Process Clinic Location
      if (clinicLocationsResult.status === 'fulfilled' && clinicLocationsResult.value.ok) {
        try {
            const extractSrcFromIframe = (iframeString: string): string => {
                if (!iframeString) return '';
                const match = iframeString.match(/src="([^"]+)"/);
                return match ? match[1] : '';
            };
            
            const result = await clinicLocationsResult.value.json();
            if (result.success && Array.isArray(result.data) && result.data.length > 0) {
                const clinic = result.data[0] as ApiClinicLocation; // Get the first clinic location
                const embedSrc = extractSrcFromIframe(clinic.map_embed);
                
                loadedData.clinicLocation = {
                    section_title: clinic.section_title,
                    section_desc: clinic.section_desc,
                    branch_name: clinic.branch_name,
                    address: clinic.address,
                    phone: clinic.phone,
                    map_link: clinic.map_link,
                    map_embed_src: embedSrc || fallbackData.clinicLocation!.map_embed_src
                };
            }
        } catch (e) { 
            console.error('Error parsing Clinic Location section JSON:', e); 
        }
      }

      
      // Process Testimonials/Reviews
      if (reviewsResult.status === 'fulfilled' && reviewsResult.value.ok) {
        try {
            const apiResponse = await reviewsResult.value.json();
            let apiReviews: ApiReview[] | null = null;
            
            if (apiResponse && apiResponse.success && Array.isArray(apiResponse.data)) {
                apiReviews = apiResponse.data;
            }

            if (apiReviews && apiReviews.length > 0) {
                loadedData.testimonials = apiReviews.map(review => ({
                    id: review.review_id,
                    name: review.username,
                    quote: review.comment,
                    imageUrl: createFullImageUrl(review.photo_url, apiBaseUrl),
                    rating: review.rating,
                }));
            }
        } catch (e) { console.error('Error parsing Reviews section JSON:', e); }
      }

      setData(loadedData);
      setLoading(false);
    };

    fetchPageData();
  }, []);

  // --- Static Data ---
  const whyChooseUsIcons = [
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.28-1.254-.743-1.667M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.28-1.254.743-1.667m0 0A5 5 0 0112 13a5 5 0 014.257 2.333M12 13v-2a3 3 0 00-3-3H9a3 3 0 00-3 3v2m0 0a5 5 0 005 5h2a5 5 0 005-5m-5-5a3 3 0 013-3h0a3 3 0 013 3v2a3 3 0 01-3 3h0a3 3 0 01-3-3V8z" /></svg>,
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318 1.907a6 6 0 00-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>,
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  ];

  // --- Sub-components ---
  const HeroSection = () => (
    <div className="relative h-[60vh] md:h-[80vh] bg-cover bg-center text-white" style={{backgroundImage: `url('${data.hero?.background_image}')`}}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
            <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight">{data.hero?.title}</h1>
            <p className="mt-6 text-lg md:text-xl max-w-2xl">{data.hero?.description}</p>
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
                <Link to="/treatments" className="px-8 py-3 bg-brand-primary text-white font-semibold rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105 shadow-lg">
                    Learn More
                </Link>
                <Link to="/contact" className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-brand-dark transition-all duration-300 transform hover:scale-105 shadow-lg">
                    Contact Us
                </Link>
            </div>
        </div>
    </div>
  );

  const AboutSection = () => (
    <section className="py-16 md:py-24 bg-brand-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">{data.about.title}</h2>
                    <p className="mt-6 text-gray-600 leading-relaxed whitespace-pre-line">{data.about.description}</p>
                </div>
                <div className="order-1 md:order-2">
                    <img src={data.about.image} alt="About Dermaluv & Dentaluv" className="rounded-lg shadow-lg w-full h-auto object-cover"/>
                </div>
            </div>
        </div>
    </section>
  );

  const WhyChooseUsSection = () => (
    <section className="py-16 md:py-24 bg-brand-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">{data.whyChooseUs.title}</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {data.whyChooseUs.points.map((point, index) => (
                    <div key={index} className="text-center p-6 bg-white rounded-lg shadow-sm transition-transform transform hover:-translate-y-2">
                        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-primary/10 mx-auto mb-4">
                            {whyChooseUsIcons[index]}
                        </div>
                        <h3 className="text-xl font-semibold text-brand-dark">{point.title}</h3>
                        <p className="mt-2 text-gray-600 text-sm">{point.description}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
  
  const BestTreatmentsSection = () => (
    <section className="py-16 md:py-24 bg-brand-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">{data.bestTreatments.title}</h2>
                <p className="mt-4 text-gray-600">{data.bestTreatments.description}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {data.bestTreatments.treatments.map((treatment) => (
                    <div key={treatment.id} className="block group">
                        <div className="relative rounded-lg overflow-hidden shadow-lg h-80">
                            <img src={treatment.imageUrl} alt={treatment.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end">
                                <h3 className="text-2xl font-serif font-bold text-white">{treatment.name}</h3>
                                <Link to="/treatments" className="px-4 py-2 bg-white/30 text-white text-xs font-semibold rounded-full backdrop-blur-sm group-hover:bg-white/50 transition-colors">
                                    Lihat Detail
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );

  const PersonalizedCareSection = () => data.personalizedCare && (
    <section className="relative bg-cover bg-center py-24 md:py-32" style={{ backgroundImage: `url('${data.personalizedCare.imageUrl}')` }}>
        <div className="absolute inset-0 bg-brand-dark/70"></div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-serif font-bold">{data.personalizedCare.title}</h2>
            <p className="mt-4 max-w-2xl mx-auto">{data.personalizedCare.description}</p>
            <Link to={data.personalizedCare.buttonLink} className="mt-8 inline-block px-8 py-3 bg-brand-primary text-white font-semibold rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105 shadow-lg">
                {data.personalizedCare.buttonText}
            </Link>
        </div>
    </section>
  );

  const PopularTreatmentsSection = () => data.popularTreatments.length > 0 && (
    <section className="py-16 md:py-24 bg-brand-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">{data.popularTreatments[0].section_title}</h2>
                <p className="mt-4 text-gray-600">{data.popularTreatments[0].section_desc}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {data.popularTreatments.map(treatment => (
                    <div key={treatment.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
                        <img src={treatment.image} alt={treatment.name} className="w-full h-56 object-cover" />
                        <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-xl font-serif font-bold text-brand-dark">{treatment.name}</h3>
                            <p className="mt-2 text-gray-600 text-sm flex-grow">{treatment.description}</p>
                            <div className="mt-6">
                               <Link to={`/treatments/${treatment.id}`} className="inline-block mt-auto px-6 py-2 bg-brand-primary/10 text-brand-primary text-sm font-semibold rounded-full hover:bg-brand-primary/20 transition-all duration-300 shadow-sm hover:shadow-md">
                                    {treatment.button_text}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );

  const DoctorsSection = () => (
    <section className="py-16 md:py-24 bg-brand-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">{data.doctors.title}</h2>
                <p className="mt-4 text-gray-600">{data.doctors.description}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                {data.doctors.doctorList.map(doctor => (
                     <div key={doctor.id} className="bg-white text-center p-8 rounded-xl shadow-lg transform transition-transform duration-300 hover:-translate-y-2 group">
                        <div className="relative w-40 h-40 mx-auto">
                            <img 
                                src={doctor.imageUrl} 
                                alt={doctor.fullName} 
                                className="w-full h-full rounded-full object-cover object-top border-4 border-white shadow-md transition-transform duration-300 group-hover:scale-105" 
                            />
                        </div>
                        <h3 className="mt-6 text-xl font-serif font-bold text-brand-dark">{doctor.fullName}</h3>
                        <p className="mt-1 text-sm text-brand-primary font-semibold">{doctor.specialization}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );

  const ProductsSection = () => data.products.productList.length > 0 && (
    <section className="py-16 md:py-24 bg-brand-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">{data.products.title}</h2>
                <p className="mt-4 text-gray-600">{data.products.description}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {data.products.productList.map(product => (
                    <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden group flex flex-col">
                        <div className="h-56 bg-gray-50 flex items-center justify-center p-4 overflow-hidden">
                          <img src={product.imageUrl} alt={product.name} className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105" />
                        </div>
                        <div className="p-4 flex flex-col flex-grow">
                            <h3 className="font-semibold text-brand-dark h-12">{product.name}</h3>
                        </div>
                    </div>
                ))}
            </div>
            <div className="text-center mt-12">
                <Link to="/products" className="px-8 py-3 bg-brand-primary text-white font-semibold rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105 shadow-lg">
                    Lihat Semua Produk
                </Link>
            </div>
        </div>
    </section>
  );

  const HomeTreatmentsSection = () => data.homeTreatments.treatmentList.length > 0 && (
    <section className="py-16 md:py-24 bg-brand-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">{data.homeTreatments.title}</h2>
                <p className="mt-4 text-gray-600">{data.homeTreatments.description}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {data.homeTreatments.treatmentList.map(treatment => (
                     <div key={treatment.id} className="bg-white rounded-lg shadow-md overflow-hidden group flex flex-col">
                        <div className="h-56 overflow-hidden">
                            <img src={treatment.imageUrl} alt={treatment.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                        </div>
                        <div className="p-4 flex flex-col flex-grow">
                            <h3 className="font-semibold text-brand-dark h-12">{treatment.name}</h3>
                            <p className="text-sm text-gray-500 line-clamp-2 flex-grow">{treatment.description}</p>
                            <div className="mt-4 text-right">
                                <Link to={treatment.detailUrl} className="inline-block px-4 py-2 bg-brand-primary/10 text-brand-primary text-xs font-semibold rounded-full hover:bg-brand-primary/20 transition-colors">
                                    Lihat Detail
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
  
  const ClinicLocationSection = () => data.clinicLocation && (
    <section className="py-16 md:py-24 bg-brand-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">{data.clinicLocation.section_title}</h2>
                    <p className="mt-4 text-gray-600">{data.clinicLocation.section_desc}</p>
                     <div className="mt-8 bg-white p-8 rounded-lg shadow-lg space-y-4">
                        <h3 className="text-2xl font-serif font-bold text-brand-dark">{data.clinicLocation.branch_name}</h3>
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-6 h-6 mt-1 text-brand-primary">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </div>
                            <p className="text-gray-600">{data.clinicLocation.address}</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex-shrink-0 w-6 h-6 text-brand-primary">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            </div>
                            <a href={`tel:${data.clinicLocation.phone}`} className="text-gray-800 font-semibold hover:text-brand-primary transition-colors">{data.clinicLocation.phone}</a>
                        </div>
                        <div className="pt-4">
                          <a href={data.clinicLocation.map_link} target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 bg-brand-primary text-white text-sm font-semibold rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105 shadow-md">
                            Buka di Google Maps
                          </a>
                        </div>
                    </div>
                </div>
                <div className="h-96 md:h-full w-full rounded-lg overflow-hidden shadow-lg">
                    <iframe
                        src={data.clinicLocation.map_embed_src}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`Map of ${data.clinicLocation.branch_name}`}
                    ></iframe>
                </div>
            </div>
        </div>
    </section>
  );

  const TestimonialsSection = () => (
    <section className="py-16 md:py-24 bg-brand-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">What Our Clients Say</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {data.testimonials.map(testimonial => (
                    <div key={testimonial.id} className="bg-white p-8 rounded-lg shadow-sm">
                        <div className="flex items-center mb-4">
                            <img src={testimonial.imageUrl} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover mr-4" />
                            <div>
                                <h3 className="font-bold text-brand-dark">{testimonial.name}</h3>
                                <div className="flex">
                                    {[...Array(testimonial.rating || 5)].map((_, i) => (
                                        <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <p className="text-gray-600 italic">"{testimonial.quote}"</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );

  if (loading && data === fallbackData) {
      return (
          <div className="flex justify-center items-center h-screen">
              <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-brand-primary"></div>
          </div>
      );
  }

  return (
    <>
      <HeroSection />
      <AboutSection />
      <WhyChooseUsSection />
      <BestTreatmentsSection />
      <PopularTreatmentsSection />
      <DoctorsSection />
      <ProductsSection />
      <HomeTreatmentsSection />
      <ClinicLocationSection />
      <PersonalizedCareSection />
      <TestimonialsSection />
    </>
  );
};

export default Home;