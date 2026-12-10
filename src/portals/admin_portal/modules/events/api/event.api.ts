import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getAdminToken } from "../../../../../cms/admin_token";
import { eventsApi } from "../../../../../landing_page/modules/home/api/events.api";

// Admin changes must refresh the public pages that show this data.
const refreshPublic = {
  async onQueryStarted(_arg: unknown, { dispatch, queryFulfilled }: { dispatch: (a: unknown) => unknown; queryFulfilled: Promise<unknown> }) {
    await queryFulfilled.catch(() => undefined);
    dispatch(eventsApi.util.invalidateTags([{ type: "Events", id: "LIST" }]));
  },
};

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface CreateEventRequest {
  title: string;
  date: string;
  location: string;
  description: string;
}

interface EventData {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

interface CreateEventResponse {
  success: boolean;
  data: EventData;
}

export const eventApi = createApi({
  reducerPath: "eventApi",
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
  tagTypes: ["Events"],
  endpoints: (builder) => ({
    createEvent: builder.mutation<CreateEventResponse, CreateEventRequest>({
      query: (eventData) => ({
        url: "/admin/events",
        method: "POST",
        body: eventData,
      }),
      invalidatesTags: ["Events"],
      ...refreshPublic,
    }),
    getEvents: builder.query<{ success: boolean; data: EventData[] }, void>({
      query: () => ({
        url: "/admin/events",
        method: "GET",
      }),
      providesTags: ["Events"],
    }),
    deleteEvent: builder.mutation<{ success: boolean }, string>({
      query: (eventId) => ({
        url: `/admin/events/${eventId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Events"],
      ...refreshPublic,
    }),
    updateEvent: builder.mutation<
      CreateEventResponse,
      CreateEventRequest & { id: string }
    >({
      query: ({ id, ...eventData }) => ({
        url: `/admin/events/${id}`,
        method: "PUT",
        body: eventData,
      }),
      invalidatesTags: ["Events"],
      ...refreshPublic,
    }),
  }),
});

export const {
  useCreateEventMutation,
  useGetEventsQuery,
  useDeleteEventMutation,
  useUpdateEventMutation,
} = eventApi;
