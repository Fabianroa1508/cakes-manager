import moment from "moment-timezone";

export const nowColombia = () => {

  const fecha = moment()
    .tz("America/Bogota")
    .format("YYYY-MM-DD HH:mm:ss");

  return new Date(fecha);
};