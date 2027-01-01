import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { getAdminToken } from "../admin_token";
import { logout } from "../../auth/slice/auth.slice";
import type {
  AdminSection,
  CmsPage,
  LayoutData,
  MediaAsset,
  NewsPost,
  PageData,
  SectionDef,
} from "../types";

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_BASE_URL,
  prepareHeaders: (headers) => {
    const token = getAdminToken();
    if (token) headers.set("authorization", `Bearer ${token}`);
    return headers;
  },
});

// An expired or invalid admin token logs the admin out.
const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  const result = await rawBaseQuery(args, api, extraOptions);
  const url = typeof args === "string" ? args : args.url;
  if (result.error?.status === 401 && url.startsWith("/admin") && url !== "/admin/login") {
    api.dispatch(logout());
  }
  return result;
};

const unwrap = <T,>(response: ApiResponse<T>) => response.data;

/**
 * Church website content: public page content plus the admin endpoints that
 * edit it. Admin changes invalidate the public tags, so the site updates at once.
 */
export const cmsApi = createApi({
  reducerPath: "cmsApi",
  baseQuery,
  tagTypes: ["Layout", "Page", "Sections", "Media", "News"],
  endpoints: (builder) => ({
    // ---------- Public ----------
    getLayout: builder.query<LayoutData, void>({
      query: () => "/cms/layout",
      transformResponse: unwrap<LayoutData>,
      providesTags: ["Layout"],
    }),
    getPage: builder.query<PageData, CmsPage>({
      query: (page) => `/cms/pages/${page}`,
      transformResponse: unwrap<PageData>,
      providesTags: (_r, _e, page) => [{ type: "Page", id: page }],
    }),
    getNews: builder.query<NewsPost[], { category?: string } | void>({
      query: (args) => ({ url: "/news", params: { site: "church", ...(args?.category ? { category: args.category } : {}) } }),
      transformResponse: unwrap<NewsPost[]>,
      providesTags: [{ type: "News", id: "PUBLIC" }],
    }),

    // ---------- Admin: auth ----------
    adminLogin: builder.mutation<
      { success: boolean; data: { accessToken: string } },
      { email: string; password: string }
    >({
      query: (body) => ({ url: "/admin/login", method: "POST", body }),
    }),

    // ---------- Admin: sections ----------
    getSchemas: builder.query<SectionDef[], void>({
      query: () => "/admin/cms/schemas",
      transformResponse: unwrap<SectionDef[]>,
    }),
    getSections: builder.query<AdminSection[], CmsPage | void>({
      query: (page) => ({ url: "/admin/cms/sections", params: page ? { page } : undefined }),
      transformResponse: unwrap<AdminSection[]>,
      providesTags: ["Sections"],
    }),
    updateSection: builder.mutation<
      AdminSection,
      { key: string; content?: Record<string, unknown>; enabled?: boolean }
    >({
      query: ({ key, ...body }) => ({ url: `/admin/cms/sections/${key}`, method: "PUT", body }),
      transformResponse: unwrap<AdminSection>,
      invalidatesTags: ["Sections", "Page", "Layout"],
    }),
    resetSection: builder.mutation<AdminSection, string>({
      query: (key) => ({ url: `/admin/cms/sections/${key}/reset`, method: "POST" }),
      transformResponse: unwrap<AdminSection>,
      invalidatesTags: ["Sections", "Page", "Layout"],
    }),
    reorderSections: builder.mutation<AdminSection[], { page: CmsPage; keys: string[] }>({
      query: (body) => ({ url: "/admin/cms/sections/order", method: "PATCH", body }),
      transformResponse: unwrap<AdminSection[]>,
      invalidatesTags: ["Sections", "Page"],
    }),

    // ---------- Admin: media library ----------
    getMedia: builder.query<MediaAsset[], void>({
      query: () => "/admin/media",
      transformResponse: unwrap<MediaAsset[]>,
      providesTags: ["Media"],
    }),
    uploadMedia: builder.mutation<MediaAsset, { file: File; alt?: string }>({
      query: ({ file, alt }) => {
        const form = new FormData();
        form.append("file", file);
        if (alt) form.append("alt", alt);
        return { url: "/admin/media", method: "POST", body: form };
      },
      transformResponse: unwrap<MediaAsset>,
      invalidatesTags: ["Media"],
    }),
    deleteMedia: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/admin/media/${id}`, method: "DELETE" }),
      invalidatesTags: ["Media"],
    }),
  }),
});

export const {
  useGetLayoutQuery,
  useAdminLoginMutation,
  useGetPageQuery,
  useGetNewsQuery,
  useGetSchemasQuery,
  useGetSectionsQuery,
  useUpdateSectionMutation,
  useResetSectionMutation,
  useReorderSectionsMutation,
  useGetMediaQuery,
  useUploadMediaMutation,
  useDeleteMediaMutation,
} = cmsApi;

/** Error message from a failed RTK Query call. */
export function apiErrorMessage(error: unknown, fallback = "Something went wrong"): string {
  const data = (error as { data?: { message?: string; error?: string } })?.data;
  return data?.message ?? data?.error ?? fallback;
}
