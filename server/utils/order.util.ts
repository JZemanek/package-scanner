export const renameDeliveryName = (dbName: string): string => {
  const dbNamesList: { dbName: string; newName: string }[] = [
    { dbName: "balikovnaNaAdresu", newName: "Balíkovna na adresu" },
    { dbName: "vlastniVydejniMista", newName: "Osobní odběr" },
    { dbName: "ppl", newName: "PPL" },
    { dbName: "pplParcelshop", newName: "PPL Parcelshop" },
    { dbName: "ceskaPostaBalikovna", newName: "Balíkovna" },
    { dbName: "custom", newName: "Ostatní" },
  ];

  const newName = dbNamesList.find((item) => {
    return item.dbName === dbName;
  })?.newName;

  if (!newName) {
    return dbName;
  }

  return newName;
};
