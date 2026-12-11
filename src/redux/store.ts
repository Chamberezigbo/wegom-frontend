import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../auth/slice/auth.slice";
import admissionReducer from "./slices/admission.slice";
import { admissionApi } from "../landing_page/modules/admission/api/admission.api";
import { moreApi } from "../landing_page/modules/more/api/more.api";
import { eventsApi } from "../landing_page/modules/home/api/events.api";
import { cmsApi } from "../cms/api/cms.api";
import { newsApi } from "../portals/admin_portal/modules/news/api/news.api";
import { eventApi } from "../portals/admin_portal/modules/events/api/event.api";
import { testimoniesApi } from "../portals/admin_portal/modules/testimonies/api/testimonies.api";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    admission: admissionReducer,
    [admissionApi.reducerPath]: admissionApi.reducer,
    [moreApi.reducerPath]: moreApi.reducer,
    [eventsApi.reducerPath]: eventsApi.reducer,
    [cmsApi.reducerPath]: cmsApi.reducer,
    [newsApi.reducerPath]: newsApi.reducer,
    [eventApi.reducerPath]: eventApi.reducer,
    [testimoniesApi.reducerPath]: testimoniesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      admissionApi.middleware,
      moreApi.middleware,
      eventsApi.middleware,
      cmsApi.middleware,
      newsApi.middleware,
      eventApi.middleware,
      testimoniesApi.middleware
    ),
});

// Types for TypeScript apps
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
