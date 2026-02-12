import fs from "fs";
import path from "path";
import Image from "next/image";
import { Artigo } from "@/types/artigo";
import styles from "@/styles/artigo.module.css";

async function getArtigos(): Promise<Artigo[]> {
  try {
    const filePath = path.join(process.cwd(), "data", "artigos.json");
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data) as Artigo[];
  } catch (err) {
    console.error("Erro ao carregar artigos:", err);
    return [];
  }
}

export const dynamic = "force-static";

export async function generateStaticParams() {
  const artigos = await getArtigos();
  return artigos.map((artigo) => ({
    slug: artigo.slug, // usa direto do JSON
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const artigos = await getArtigos();
  const artigo = artigos.find((a) => a.slug === params.slug);

  return {
    title: artigo?.title || "Artigo",
    description: artigo?.description ?? (artigo?.content.slice(0, 150) || "Descrição do artigo"),
  };
}

export default async function ArtigoPage({ params }: { params: { slug: string } }) {
  const artigos = await getArtigos();
  const artigo = artigos.find((a) => a.slug === params.slug); // busca pelo slug direto

  if (!artigo) {
    return <div>Artigo não encontrado</div>;
  }

  return (
    <div className={styles.container}>
      <h1>{artigo.title}</h1>
      <p><strong>Autor:</strong> {artigo.author}</p>
      <p><strong>Data:</strong> {artigo.date}</p>
      <div className={styles.content}>{artigo.content}</div>
      <Image
        src={artigo.image ?? "/fallback.jpg"} // agora usa imagens locais .jpg
        alt={artigo.title}
        width={800}
        height={400}
        className={styles.image}
      />
    </div>
  );
}
