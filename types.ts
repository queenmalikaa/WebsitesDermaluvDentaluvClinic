export enum TreatmentCategory {
  GLOWING = 'Glowing',
  ACNE_AND_SCAR = 'Acne and Scar',
  SKIN_REPAIR = 'Skin Repair',
  ANTI_AGING = 'Anti Aging',
  DENTAL = 'Dental Care',
}

export enum ProductCategory {
  ACNE = 'Acne Skincare',
  HYPERPIGMENTATION = 'Hiperpigmentasi & Melasma',
  BRIGHTENING = 'Brightening Skincare',
}

export enum ClinicLocationCategory {
  PANGKALPINANG = 'Pangkalpinang',
  KEBUMEN = 'Kebumen',
}


export interface Treatment {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  longDescription?: string;
  benefits?: string[];
  price?: number;
  imageUrl: string;
}

export interface Product {
  id: string;
  name:string;
  description: string;
  imageUrl: string;
  category: string;
  price: number;
  shopeeUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  imageUrl: string;
}

export interface BeforeAfterEntry {
  id: string;
  treatmentName: string;
  beforeUrl: string;
  afterUrl: string;
  description: string;
}

export interface Clinic {
  id: string;
  name: string;
  location: ClinicLocationCategory;
  address: string;
  phone: string;
  email?: string;
  googleMapsUrl: string;
  imageUrl: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  imageUrl: string;
  bio: string;
}