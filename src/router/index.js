import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/HomeView.vue";
import Jobs from "@/views/JobsView.vue";
import NotFound from "@/views/NotFound.vue";
import JobView from "@/views/JobView.vue";
import AddJobView from "@/views/AddJobView.vue";
import EditJobView from "@/views/EditJobView.vue";
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Home",
      component: Home,
    },
    {
      path: "/jobs",
      name: "Jobs",
      component: Jobs,
    },
    {
      path: "/job/:id",
      name: "Job",
      component: JobView,
    },
    {
      path: "/jobs/add",
      name: "Add",
      component: AddJobView,
    },
    {
      path: "/job/:id/edit",
      name: "Edit",
      component: EditJobView,
    },
    {
      path: "/:catchAll(.*)",
      name: "NotFound",
      component: NotFound,
    },
  ],
});

export default router;
