export interface Artigo {
  title: string;
  slug: string;
  author: string;
  date: string;
  content: string;
  image?: string;       // agora opcional, já que usamos fallback
  description?: string; // nova propriedade opcional para resumo
}
