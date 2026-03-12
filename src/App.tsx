import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ConfigProvider, theme } from "antd";
import BookingsDisplay from "./components/BookingsDisplay";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 25000,
      gcTime: 5 * 60 * 1000,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider
        theme={{
          algorithm: theme.darkAlgorithm,
          token: {
            colorPrimary: "#6366f1",
            colorBgBase: "#0a0a1f",
            colorBgContainer: "rgba(255,255,255,0.03)",
            colorBgElevated: "#11112a",
            colorBorder: "rgba(99,102,241,0.2)",
            colorText: "#e2e8f0",
            colorTextSecondary: "#94a3b8",
            borderRadius: 10,
            fontFamily: "'Inter', sans-serif",
            fontSize: 15,
          },
          components: {
            Table: {
              headerBg: "rgba(99,102,241,0.08)",
              headerColor: "#c7d2fe",
              rowHoverBg: "rgba(99,102,241,0.1)",
              borderColor: "rgba(99,102,241,0.15)",
              bodySortBg: "transparent",
            },
          },
        }}
      >
        <BookingsDisplay />
      </ConfigProvider>
    </QueryClientProvider>
  );
}

export default App;
