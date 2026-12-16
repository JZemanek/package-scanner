export const loginByUsernameApi = async (data: {
  username: string;
  password: string;
}) => {
  const { fetch: fetchSession } = useUserSession();

  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (response.ok) {
    await fetchSession();
    await navigateTo("/scanner");
  }
};
