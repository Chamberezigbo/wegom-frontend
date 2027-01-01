import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getAdminToken } from "../../../../../cms/admin_token";
import { cmsApi } from "../../../../../cms/api/cms.api";

// Admin changes must refresh the public news list (home ticker, News page).
const refreshPublicNews = {
  async onQueryStarted(_arg: unknown, { dispatch, queryFulfilled }: { dispatch: (a: unknown) => unknown; queryFulfilled: Promise<unknown> }) {
    await queryFulfilled.catch(() => undefined);
    dispatch(cmsApi.util.invalidateTags(["News"]));
  },
};

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface CreateNewsRequest {
  title: string;
  body: string;
  summary: string;
  category: string;
  imageUrl?: string;
  published?: boolean;
}

interface NewsData {
  id: string;
  title: string;
  summary: string;
  category: string;
  body: string;
  imageUrl: string | null;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

interface CreateNewsResponse {
  success: boolean;
  data: NewsData;
}

export const newsApi = createApi({
  reducerPath: "newsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      const token = getAdminToken();
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["News"],
  endpoints: (builder) => ({
    createNews: builder.mutation<CreateNewsResponse, CreateNewsRequest>({
      query: (newsData) => ({
        url: "/admin/news?site=church",
        method: "POST",
        body: newsData,
      }),
      invalidatesTags: ["News"],
      ...refreshPublicNews,
    }),


    getNews: builder.query<{ success: boolean; data: NewsData[] }, void>({
      query: () => ({
        url: "/admin/news?site=church",
        method: "GET",
      }),
      providesTags: ["News"],
    }),


    deleteNews: builder.mutation<{ success: boolean }, string>({
      query: (newsId) => ({
        url: `/admin/news/${newsId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["News"],
      ...refreshPublicNews,
    }),


    updateNews: builder.mutation<CreateNewsResponse, CreateNewsRequest & { id: string }>({
      query: ({ id, ...newsData }) => ({
        url: `/admin/news/${id}`,
        method: "PUT",
        body: newsData,
      }),
      invalidatesTags: ["News"],
      ...refreshPublicNews,
    }),


  }),
});

export const { useCreateNewsMutation, useGetNewsQuery, useDeleteNewsMutation, useUpdateNewsMutation } =
  newsApi;
