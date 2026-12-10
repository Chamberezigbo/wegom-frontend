import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getAdminToken } from "../../../../../cms/admin_token";
import { moreApi } from "../../../../../landing_page/modules/more/api/more.api";

// Admin changes must refresh the public pages that show this data.
const refreshPublic = {
  async onQueryStarted(_arg: unknown, { dispatch, queryFulfilled }: { dispatch: (a: unknown) => unknown; queryFulfilled: Promise<unknown> }) {
    await queryFulfilled.catch(() => undefined);
    dispatch(moreApi.util.invalidateTags(["Testimonies"]));
  },
};

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface TestimonyData {
  id: string;
  name: string;
  email: string;
  message: string;
  photoUrl: string | null;
  status: "pending" | "approved";
  createdAt: string;
}

interface ListResponse {
  success: boolean;
  data: TestimonyData[];
}

interface SingleResponse {
  success: boolean;
  data: TestimonyData;
}

export const testimoniesApi = createApi({
  reducerPath: "testimoniesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      const token = getAdminToken();
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Testimonies"],
  endpoints: (builder) => ({
    getTestimonies: builder.query<ListResponse, { status?: string } | void>({
      query: (arg) => ({
        url: "/admin/testimonies",
        params: arg?.status ? { status: arg.status } : undefined,
        method: "GET",
      }),
      providesTags: ["Testimonies"],
    }),

    deleteTestimony: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({
        url: `/admin/testimonies/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Testimonies"],
      ...refreshPublic,
    }),

    approveTestimony: builder.mutation<SingleResponse, string>({
      query: (id) => ({
        url: `/admin/testimonies/${id}/approve`,
        method: "POST",
      }),
      invalidatesTags: ["Testimonies"],
      ...refreshPublic,
    }),
  }),
});

export const {
  useGetTestimoniesQuery,
  useDeleteTestimonyMutation,
  useApproveTestimonyMutation,
} = testimoniesApi;
