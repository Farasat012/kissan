import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Routing from "./routes/routes";
import { store, persistor } from "./store";

const queryClient = new QueryClient();

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <Routing />
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
