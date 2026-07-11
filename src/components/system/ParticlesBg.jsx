import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBg() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: true, zIndex: -1 },
        background: { color: "transparent" },
        particles: {
          number: { value: 80 },
          color: { value: "#EF6C33" },
          links: {
            enable: true,
            color: "#EF6C33",
            distance: 150,
            opacity: 0.4
          },
          move: { enable: true, speed: 2 }
        }
      }}
    />
  );
}