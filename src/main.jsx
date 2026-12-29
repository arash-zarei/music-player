import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ApolloProvider from "./app/providers/ApolloProvider";
import { BrowserRouter } from "react-router";

createRoot(document.getElementById("root")).render(
  <ApolloProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ApolloProvider>,
);
