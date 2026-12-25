export default defineEventHandler(async (event) => {
    const { backendUrl } = useRuntimeConfig(event);
    const response = await fetch(`${backendUrl}/education`, {
        // headers:{
        //     Authorization:`Bearer ${process.env.}`
        // }
    });
    return response;
});
