import { api } from "./api";

export const getDashboard = async () => {
  const { data } = await api.get("/dashboard");
  return data;
};

export const getVentasPorDia = async () => {
  const { data } =
    await api.get(
      "/reportes/ventas-por-dia"
    );

  return data;
};

