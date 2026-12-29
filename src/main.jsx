import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ApolloProvider from "./app/providers/ApolloProvider";

createRoot(document.getElementById("root")).render(
  <ApolloProvider>
    <App />
  </ApolloProvider>,
);
