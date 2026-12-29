import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ApolloProvider from "./app/providers/ApolloProvider";
import PlayerProvider from "./app/providers/PlayerProvider";
import { BrowserRouter } from "react-router";

createRoot(document.getElementById("root")).render(
  <ApolloProvider>
    <BrowserRouter>
      <PlayerProvider>
        <App />
      </PlayerProvider>
    </BrowserRouter>
  </ApolloProvider>,
);
