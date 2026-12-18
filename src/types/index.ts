export interface AtelierCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
  specs: string[];
}

export interface ConsultationForm {
  name: string;
  phone: string;
  garment: string;
  preferredDate?: string;
  notes?: string;
}
