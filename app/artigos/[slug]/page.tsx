import fs from "fs";
import path from "path";
import slugify from "slugify";
import { Artigo } from "@/types/artigo";
import styles from "@/styles/artigo.module.css";

async function getArtigos(): Promise<Artigo[]> {
  const filePath = path.join(process.cwd(), "data", "artigos.json");
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data) as Artigo[];
}

export const dynamic = "force-static";

export async function generateStaticParams() {
  const artigos = await getArtigos();
  return artigos.map((artigo) => ({
    slug: slugify(artigo.title, { lower: true }),
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const artigos = await getArtigos();
  const artigo = artigos.find(
    (a) => slugify(a.title, { lower: true }) === params.slug
  );

  return {
    title: artigo?.title || "Artigo",
    description: artigo?.content.slice(0, 150) || "Descrição do artigo",
  };
}

export default async function ArtigoPage({ params }: { params: { slug: string } }) {
  const artigos = await getArtigos();
  const artigo = artigos.find(
    (a) => slugify(a.title, { lower: true }) === params.slug
  );

  if (!artigo) {
    return <div>Artigo não encontrado</div>;
  }

  return (
    <div className={styles.container}>
      <h1>{artigo.title}</h1>
      <p><strong>Autor:</strong> {artigo.author}</p>
      <p><strong>Data:</strong> {artigo.date}</p>
      <div className={styles.content}>{artigo.content}</div>
      <a href={`/artigos/${params.slug}/imagem`} className={styles.link}>
        Ver versão com imagem
      </a>
    </div>
  );
}
