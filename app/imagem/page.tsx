import styles from "@/styles/imagem.module.css";
import { getRandomDescription } from "@/utils/descriptions";

export default async function ImagemPage({ searchParams }: { searchParams: { src?: string } }) {
  const imageUrl = searchParams.src || "https://picsum.photos/1200/800?random=999";
  const description = await getRandomDescription();

  return (
    <div
      className={styles.background}
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      <div className={styles.overlay}>
        <h2>Sobre esta imagem</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}
