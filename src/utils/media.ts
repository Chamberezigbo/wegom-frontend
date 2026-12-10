/**
 * Turns a stored image path into a URL the browser can load.
 * - Full URLs (http/https) are returned as is.
 * - /uploads/... files live on the backend (admin uploads).
 * - Any other path (e.g. /images/...) is bundled with this website.
 */
export const getMediaUrl = (path?: string | null) => {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;

    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    if (!normalizedPath.startsWith("/uploads/")) return normalizedPath;

    const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
    // Uploads are served from the backend root, not the /api prefix.
    const rootUrl = baseUrl.replace(/\/api\/?$/, "");
    return `${rootUrl}${normalizedPath}`;
};
