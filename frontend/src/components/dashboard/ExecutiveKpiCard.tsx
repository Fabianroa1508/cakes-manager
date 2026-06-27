interface Props {
  titulo: string;
  valor: string;
  subtitulo: string;
  icono: string;
  color: string;
}

export default function ExecutiveKpiCard({
  titulo,
  valor,
  subtitulo,
  icono,
  color,
}: Props) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: 16,
        padding: 18,
        height: 145,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: "0 2px 8px rgba(15,23,42,.04)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: `${color}15`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <i
            className={icono}
            style={{
              fontSize: 30,
              color,
            }}
          />
        </div>

        <div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: ".04em",
              color: "#0f172a",
              textTransform: "uppercase",
            }}
          >
            {titulo}
          </div>

          <div
            style={{
              fontSize: 28,
              fontWeight: 800,
              color,
              marginTop: 4,
            }}
          >
            {valor}
          </div>

          <div
            style={{
              fontSize: 13,
              color: "#64748b",
              marginTop: 2,
            }}
          >
            {subtitulo}
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: 5,
          alignItems: "end",
        }}
      >
        {[10, 18, 12, 24, 16, 30, 18, 27].map((h, index) => (
          <div
            key={index}
            style={{
              width: 28,
              height: h,
              borderRadius: 4,
              background: `${color}35`,
            }}
          />
        ))}
      </div>
    </div>
  );
}