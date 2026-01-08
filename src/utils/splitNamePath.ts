export const splitNamePath = (name?: string): string => {
  if (!name) return ''; // Mengembalikan string kosong jika name tidak ada
  const parts = name.split("/");
  
  return parts[parts.length - 1]; // Mengembalikan elemen terakhir dari array
};
