export const getOrdersByAfterAndOffsetFromVk = async (lastSync: number, offset: number) => {
    const config = useRuntimeConfig();
    try {
        const response = await fetch(`${config.apiUrlVk}${config.apiTokenVk}&after=${lastSync}&offset=${offset}&limit=100&orderby=date&order=1`,{
            method: "GET",
            headers: {
                "Accept": "application/json"
            }
        });

        if(response.status === 429){
            return;
        }

        

    } catch (error) {
        console.log(error);
    }
};