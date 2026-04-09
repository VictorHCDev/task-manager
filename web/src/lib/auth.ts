const saveAuth = (token: string, name: string, email: string) => {
    localStorage.setItem("token", token);
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
}

const clearAuth = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
}

const isAuthenticated = () => {
    if (typeof window === "undefined")
        return false;

    return Boolean(localStorage.getItem("token"));
}

const getUserName = () => {
    if (typeof window === "undefined")
        return ""

    return localStorage.getItem("userName") || "";
}

export { saveAuth, clearAuth, isAuthenticated, getUserName };