import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

const theme = createTheme({
  typography: { fontFamily: "Roboto, sans-serif" },
  palette: { primary: { main: "#1976d2" }, background: { default: "#f5f6fa" } },
  shape: { borderRadius: 16 },
});

ReactDOM.createRoot(document.getElementById("licayan")).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <App />
  </ThemeProvider>
);
