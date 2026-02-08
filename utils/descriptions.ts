export async function getRandomDescription(): Promise<string> {
  try {
    // Busca uma citação aleatória da API Quotable
    const res = await fetch("https://api.quotable.io/random?tags=wisdom|creativity|life");
    const data = await res.json();
    return data.content;
  } catch (error) {
    // Fallback local se a API não responder
    const frases = [
      "Esta imagem transmite energia e movimento.",
      "As cores sugerem tranquilidade e equilíbrio.",
      "O contraste remete à criatividade e inovação.",
      "A composição lembra colaboração e união.",
      "Os elementos visuais evocam conhecimento e aprendizado."
    ];
    const index = Math.floor(Math.random() * frases.length);
    return frases[index];
  }
}
