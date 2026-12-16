// "2025-12-02" -> "02/12/2025" (día/mes/año); cualquier otro formato se deja tal cual
export const formatDate = (date) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date || "");
  return match ? `${match[3]}/${match[2]}/${match[1]}` : date;
};
