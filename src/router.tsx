import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  redirect,
} from "@tanstack/react-router";
import CharacterDetails from "./features/CharacterDetails";
import Characters from "./features/Characters";

const parentRoute = createRootRoute({
  component: () => (
    <div>
      <h1>Rick & Morty Explorer</h1>
      <Outlet />
    </div>
  ),
});

const characters = createRoute({
  getParentRoute: () => parentRoute,
  path: "/characters",
  component: Characters,
});

const characterDetail = createRoute({
  getParentRoute: () => parentRoute,
  path: "/characters/$id",
  component: CharacterDetails,
});

const index = createRoute({
  getParentRoute: () => parentRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/characters" });
  },
});

const routeTree = parentRoute.addChildren([index, characters, characterDetail]);

export const Router = createRouter({
  routeTree,
});
