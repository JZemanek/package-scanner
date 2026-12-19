import {defineStore} from 'pinia';

export const useSelectedEshop = defineStore('eshop', () => {
    const eshopId = ref<number>(0);

    const setEshopId = (id: number) => {
        eshopId.value = id;
    };

    const getEshopId = () =>{
        return eshopId.value;
    }

    return {setEshopId, getEshopId};
});