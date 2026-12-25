import { findAllEshops } from "../repositories/eshop.repo";

export const getAllEshops = async () => {
  const eshops = await findAllEshops();
  if (eshops.length === 0) {
    return [];
  }
  return eshops;
};

export const getAllEshopsForFilter = async () => {
  const eshops = await findAllEshops();
  if(eshops.length === 0 || !eshops){
    return [];
  };
  const filterEshops = eshops.map((eshop) => {
    return { uuid: eshop.uuid, name: eshop.name, shortcut: eshop.shortcut, color: eshop.color };
  });
  return filterEshops;
};
