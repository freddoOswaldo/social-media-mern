import React from "react";
import ReactDOM from "react-dom/client";
import isPropValid from "@emotion/is-prop-valid";
import { StyleSheetManager } from "styled-components";
import "./index.css";
import App from "./App";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store } from "redux-client";
import { persistStore } from "redux-persist";
import axiosInstance from "api/interceptor";
import { initUser, setLogout } from "redux-client/states";

// Log out automatically when the token is expired or invalid
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && store.getState().auth.token) {
      store.dispatch(setLogout());
      store.dispatch(initUser());
    }
    return Promise.reject(error);
  }
);

// styled-components v6 forwards every prop to the DOM: only pass valid HTML attributes
const shouldForwardProp = (prop, target) =>
  typeof target === "string" ? isPropValid(prop) : true;

const persistor = persistStore(store);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <StyleSheetManager shouldForwardProp={shouldForwardProp}>
          <App />
        </StyleSheetManager>
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
