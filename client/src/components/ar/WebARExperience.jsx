import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { XR, createXRStore } from "@react-three/xr";

const xrStore = createXRStore();

function WebARExperience({ children }) {
  const [support, setSupport] = useState("Checking WebXR support...");
  const [error, setError] = useState("");

  useEffect(() => {
    async function checkSupport() {
      if (!window.isSecureContext) {
        setSupport("Not supported: open the site using HTTPS or localhost.");
        return;
      }

      if (!navigator.xr) {
        setSupport("WebXR is unavailable in this browser.");
        return;
      }

      try {
        const supported =
          await navigator.xr.isSessionSupported("immersive-ar");

        setSupport(
          supported
            ? "WebXR AR is supported on this device."
            : "This browser/device does not support immersive AR."
        );
      } catch (err) {
        setSupport(`Support check failed: ${err.name}: ${err.message}`);
      }
    }

    checkSupport();
  }, []);

  
const startAR = async () => {
  setError("");

  try {
    if (!navigator.xr) {
      setError(
        "Immersive WebAR is unavailable. Please use a supported Android device."
      );
      return;
    }

    const supported =
      await navigator.xr.isSessionSupported("immersive-ar");

    if (!supported) {
      setError(
        "Your device does not support immersive WebAR. You can still use 3D Preview."
      );
      return;
    }

    await xrStore.enterAR();
  } catch (err) {
    console.error("WebAR error:", err);
    setError(`${err.name}: ${err.message}`);
  }
};


  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <div
        style={{
          position: "absolute",
          zIndex: 20,
          top: 15,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          width: "90%",
        }}
      >
        <button
          type="button"
          onClick={startAR}
          style={{
            padding: "12px 24px",
            borderRadius: 10,
            border: "none",
            background: "#37c8d8",
            color: "#071827",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Enter WebAR
        </button>

        <p style={{ color: "white", fontSize: 13 }}>{support}</p>

        {error && (
          <p style={{ color: "#ff7777", fontSize: 13 }}>
            {error}
          </p>
        )}
      </div>

      <Canvas
        camera={{ position: [0, 0, 6], fov: 40 }}
        gl={{ alpha: true, antialias: true }}
      >
        <XR store={xrStore}>{children}</XR>
      </Canvas>
    </div>
  );
}

export default WebARExperience;