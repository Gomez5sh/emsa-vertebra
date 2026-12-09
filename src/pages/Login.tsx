import { Button, Form, Input, message } from "antd";
import { BiBulb } from "react-icons/bi";
import Logo from "../data/logo.svg";
import LogoEmsa from "../data/LogosEMSAs2.png";
import { useContextState } from "../contexts/ContextProvider";

const Login = () => {
  const { setLogin, setUser } = useContextState();

  const onFinish = (values: { username: string; password: string }) => {
    if (values.username === "admin" && values.password === "vertebra2022") {
      setUser({ name: values.username });
      setLogin(true);
      message.success("Inicio de sesión exitoso");
    } else {
      message.error("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 bg-slate-50">
      <div className="hidden lg:flex lg:col-span-7 flex-col justify-between bg-[#081c3a] text-white p-12 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-400/30">
            <BiBulb className="text-2xl" />
          </span>
          <span className="text-2xl font-bold tracking-tight">
            SMART<span className="text-sky-300">ECO</span>
          </span>
        </div>

        <div className="relative z-10 max-w-xl space-y-5">
          <h1 className="text-4xl font-bold tracking-tight text-white leading-tight m-0">
            Monitoreo de detección y ausencia de tensión en red
          </h1>
          <p className="text-base text-slate-300 leading-relaxed m-0">
            Plataforma operativa de EMSA y Vertebra Soluciones para consultar
            hojas de vida, estado por etapa y tableros de telemedición en
            circuitos de media tensión.
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between pt-6 border-t border-white/10">
          <div className="rounded-lg bg-white/95 px-4 py-2">
            <img src={LogoEmsa} alt="EMSA" className="h-8 w-auto object-contain" />
          </div>
          <span className="text-xs text-slate-400">Vertebra Soluciones · v2.0.0</span>
        </div>
      </div>

      <div className="lg:col-span-5 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8 sm:p-10">
          <div className="flex flex-col items-center text-center mb-8">
            <img src={Logo} alt="Logo Vertebra" className="h-14 w-auto mb-4" />
            <h2 className="text-2xl font-semibold text-slate-900 m-0">
              Iniciar sesión
            </h2>
            <p className="text-sm text-slate-500 mt-1 m-0">
              Ingresá tus credenciales para acceder a los tableros
            </p>
          </div>

          <Form
            name="login"
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
            requiredMark={false}
          >
            <Form.Item
              label={<span className="text-sm font-medium text-slate-700">Usuario</span>}
              name="username"
              rules={[{ required: true, message: "Ingresá tu usuario" }]}
            >
              <Input size="large" placeholder="admin" className="rounded-lg" />
            </Form.Item>

            <Form.Item
              label={<span className="text-sm font-medium text-slate-700">Contraseña</span>}
              name="password"
              rules={[{ required: true, message: "Ingresá tu contraseña" }]}
            >
              <Input.Password
                size="large"
                placeholder="••••••••"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item className="mb-0 pt-2">
              <Button
                size="large"
                type="primary"
                htmlType="submit"
                block
                style={{
                  backgroundColor: "#15803d",
                  borderColor: "#15803d",
                  borderRadius: "0.5rem",
                  fontWeight: 600,
                }}
              >
                Ingresar al sistema
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Login;
