import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/page.module.css";
import { Artigo } from "@/types/artigo";

async function getArtigos(): Promise<Artigo[]> {
  const filePath = path.join(process.cwd(), "data", "artigos.json");
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data) as Artigo[];
}

export default async function HomePage() {
  const artigos = await getArtigos();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>Últimos Artigos</h2>
        <div className={styles.grid}>
          {artigos.map((artigo: Artigo) => (
            <Link
              key={artigo.slug}
              href={`/artigos/${artigo.slug}`}
              className={styles.card}
            >
              <Image
                src={artigo.image ?? "/fallback.jpg"} // agora usa imagens locais .jpg
                alt={artigo.title}
                width={400}
                height={200}
                className={styles.cardImage}
              />
              <h3>{artigo.title}</h3>
              <p>
                <strong>{artigo.author}</strong> • {artigo.date}
              </p>
              <p>{artigo.description ?? artigo.content.slice(0, 100)}...</p>
            </Link>
          ))}
        </div>
      </div>
      <footer className={styles.footer}>
        © 2026 - Meu Blog | Criado por Fernando
      </footer>
    </div>
  );
}
