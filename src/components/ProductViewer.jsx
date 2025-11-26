import { Canvas } from "@react-three/fiber";
import useMacbookStore from "../store/";
import clsx from "clsx";
import { Box, OrbitControls } from "@react-three/drei";
import { StudioLight } from "./three/StudioLight";
import { ModelSwitcher } from "./three/ModelSwitcher";
import { useMediaQuery } from "react-responsive";

export const ProductViewer = () => {
  const { color, scale, setColor, setScale } = useMacbookStore();

  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });

  return (
    <section id="product-viewer">
      <h2>Take a closer look.</h2>

      <div className="controls">
        <p className="info">
          Macbook Pro | Available in 14" & 16" in Space Gray $ Drak Gray
        </p>

        <div className="flex-center gap-5 mt-5">
          <div className="color-control">
            <div
              onClick={() => setColor("#adb5bd")}
              className={clsx(
                "bg-neutral-300",
                color === "#adb5db" && "active"
              )}
            />
            <div
              onClick={() => setColor("#2e2c2e")}
              className={clsx(
                "bg-neutral-900",
                color === "#2e2c2e" && "active"
              )}
            />
          </div>

          <div className="size-control">
            <div
              onClick={() => setScale(0.06)}
              className={clsx(
                scale == 0.06
                  ? "bg-white text-black"
                  : "bg-transparent text-white"
              )}
            >
              <p>14"</p>
            </div>
            <div
              onClick={() => setScale(0.08)}
              className={clsx(
                scale == 0.08
                  ? "bg-white text-black"
                  : "bg-transparent text-white"
              )}
            >
              <p>16"</p>
            </div>
          </div>
        </div>
      </div>

      <Canvas
        id="canvas"
        // position: posição inicial do bloco em x, y, z
        // fov: zoom inicial do objeto
        // near: a aproximação mínima do objeto
        // far: o máximo que pode afastar do objeto
        camera={{ position: [0, 2, 5], fov: 50, near: 0.1, far: 100 }}
      >
        <StudioLight />
        {/* <MacbookModel14 scale={0.06} position={[0, 0, 0]} /> */}
        <ModelSwitcher
          scale={isMobile ? scale - 0.03 : scale}
          isMobile={isMobile}
        />
        {/* Agora está na hora de transformar essa box no objeto real que deseja, para isso:
        - baixe o modelo .glb
        - no terminal, vá para a rota que se encontra os modelos ./public/models
        - npx gltfjsx ./`o item que desejar` -T*/}
      </Canvas>
    </section>
  );
};
