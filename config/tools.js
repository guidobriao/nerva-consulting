// Flag della pagina Tool.
//
// Le cinque calcolatrici fiscali di /tools/ non sono ancora online: le loro card
// portano il badge "Coming soon" e non hanno azioni. Vengono mostrate solo con
// NEXT_PUBLIC_TOOLS_COMING_SOON=true; senza variabile restano nascoste, ed è
// quello che ottiene la build di produzione (il workflow di deploy non la
// definisce), come per NEXT_PUBLIC_SITE_MODE.
//
// Il valore è letto a livello di modulo: il render del server e il bundle client
// devono decidere la stessa lista di card.
export const showComingSoonTools =
  process.env.NEXT_PUBLIC_TOOLS_COMING_SOON === 'true';