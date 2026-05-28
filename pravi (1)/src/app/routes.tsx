import { createBrowserRouter } from "react-router";
import { Splash } from "./screens/Splash";
import { Introduction } from "./screens/Introduction";
import { VisitMode } from "./screens/VisitMode";
import { Onboarding } from "./screens/Onboarding";
import { Map } from "./screens/Map";
import { RoomScan } from "./screens/RoomScan";
import { RoomContent } from "./screens/RoomContent";
import { Archive } from "./screens/Archive";
import { Reflection } from "./screens/Reflection";
import { Completion } from "./screens/Completion";
import { About } from "./screens/About";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Splash,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { path: "introduction", Component: Introduction },
      { path: "visit-mode", Component: VisitMode },
      { path: "onboarding", Component: Onboarding },
      { path: "map", Component: Map },
      { path: "room/:roomId/scan", Component: RoomScan },
      { path: "room/:roomId/content", Component: RoomContent },
      { path: "archive", Component: Archive },
      { path: "reflection", Component: Reflection },
      { path: "completion", Component: Completion },
      { path: "about", Component: About },
    ],
  },
]);
