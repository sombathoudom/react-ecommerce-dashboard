import { Routes, Route } from "react-router";
import { lazy, Suspense } from "react";
import { ROUTE_PATH } from "./lib/route";
import AppLayout from "./layouts";
import Loading from "@/components/loading";
const ProductPage = lazy(() => import("./pages/product"));
const ProductCreate = lazy(() => import("./pages/product/create"));
const ProductUpdate = lazy(() => import("./pages/product/update"));

function App() {
  return (
    <Routes>
      {/* Layout Wrap */}
      <Route
        path={ROUTE_PATH.root}
        element={
          <Suspense fallback={<Loading />}>
            <AppLayout />
          </Suspense>
        }
      >
        <Route
          path={ROUTE_PATH.product}
          element={
            <Suspense fallback={<Loading />}>
              <ProductPage />
            </Suspense>
          }
        />
        <Route
          path={ROUTE_PATH.ProductCreate}
          element={
            <Suspense fallback={<Loading />}>
              <ProductCreate />
            </Suspense>
          }
        />
        <Route
          path={ROUTE_PATH.ProductUpdate}
          element={
            <Suspense fallback={<Loading />}>
              <ProductUpdate />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
