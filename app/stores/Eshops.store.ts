import { defineStore } from "pinia";
import { returnAllEshopData } from "~/api/eshops.api";
import type { EshopResponse } from "~~/shared/eshop.type";

export const useEshopsStore = defineStore("eshop", () => {
  const eshopsList = ref<EshopResponse[]>([]);

  const selectedEshop = ref<EshopResponse>({
    uuid: "0",
    name: "",
    shortcut: "",
    color: ""
  });

  const loadEshops = async () => {
    eshopsList.value = await returnAllEshopData();
    return eshopsList.value;
  };

  const setEshopData = (data: EshopResponse): void => {
    selectedEshop.value = data;
  };

  const getEshopData = (): EshopResponse => {
    return selectedEshop.value;
  };

  const getEshopId = (): string => {
    return selectedEshop.value.uuid;
  };

  const getAllEshops = (): EshopResponse[] => {
    return eshopsList.value;
  };

  return { getEshopData, getEshopId, setEshopData, loadEshops, getAllEshops, eshopsList };
});
