import { useEffect, useState } from "react";
import { getApplicationStatus } from "./api/health";
import "./styles.css";

type ApiState = "checking" | "online" | "offline";

export default function App() {
  const [apiState, setApiState] = useState<ApiState>("checking");

  useEffect(() => {
    getApplicationStatus()
      .then(() => setApiState("online"))
      .catch(() => setApiState("offline"));
  }, []);

  const statusLabel = {
    checking: "Verificando API",
    online: "API conectada",
    offline: "API indisponivel",
  }[apiState];

  return (
    <main>
      <section className="hero" aria-labelledby="page-title">
        <p className="eyebrow">E-commerce em construcao</p>
        <h1 id="page-title">Miziara</h1>
        <p className="intro">
          A base tecnica da loja esta pronta para receber catalogo, clientes,
          carrinho, pedidos e pagamentos.
        </p>
        <div className={`status status--${apiState}`} role="status">
          <span aria-hidden="true" />
          {statusLabel}
        </div>
      </section>
    </main>
  );
}
