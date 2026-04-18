import { RouterProvider } from "react-router";
import { router } from "./routes";
import { PageLoader } from "./components/PageLoader";
import { SoundProvider } from "./components/SoundEngine";

export default function App() {
  return (
    <SoundProvider>
      <PageLoader />
      <RouterProvider router={router} />
    </SoundProvider>
  );
}
