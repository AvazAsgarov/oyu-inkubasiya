/** "Şəhər" and "seher", "INNOLAND" and "innoland" become the same text. Used at build time and in the browser. */
export const fold = (text: string) =>
  text
    .replace(/[İIı]/g, 'i')
    .toLowerCase()
    .replace(/ə/g, 'e')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
