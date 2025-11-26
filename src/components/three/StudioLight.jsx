import { Environment, Lightformer, SpotLight } from "@react-three/drei";
import React from "react";

export const StudioLight = () => {
  return (
    <group name="lights">
      <Environment resolution={256}>
        <group>
          <Lightformer
            form={"rect"}
            intensity={10}
            position={[-10, 5, -5]}
            scale={10}
            rotation-y={Math.PI / 2}
          />
          <Lightformer
            form={"rect"}
            intensity={5}
            position={[5, 5, 1]}
            scale={10}
            rotation-y={Math.PI / 2}
          />
        </group>
      </Environment>
      {/* <SpotLight angle={0.15} decay={0} intensity={Math.PI * 2} /> */}
    </group>
  );
};
