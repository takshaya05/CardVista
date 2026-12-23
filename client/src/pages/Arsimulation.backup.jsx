import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import { useNavigate } from "react-router-dom";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  OrbitControls,
  RoundedBox,
  Text
} from "@react-three/drei";
import {
  FaArrowLeft,
  FaCube,
  FaPalette,
  FaSyncAlt,
  FaExpand,
  FaCompress,
  FaPlus,
  FaMinus,
  FaRedo,
  FaPlay,
  FaPause,
  FaCheckCircle,
  FaExclamationCircle,
  FaDownload,
  FaShareAlt,
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaLinkedin,
  FaInstagram,
  FaCamera
} from "react-icons/fa";

const apiUrl = (
  import.meta.env.VITE_API_URL ||
  "https://cardvista-server.onrender.com"
).replace(/\/$/, "");

const themes = [
  { name: "Cyan", primary: "#57dce8", secondary: "#123c48", glow: "#37c8d8" },
  { name: "Ocean", primary: "#5daeff", secondary: "#122e50", glow: "#3289ed" },
  { name: "Violet", primary: "#b69aff", secondary: "#30234d", glow: "#9871ee" },
  { name: "Emerald", primary: "#63e6b0", secondary: "#123c32", glow: "#36c992" },
  { name: "Amber", primary: "#ffc66d", secondary: "#49351e", glow: "#e9a83f" },
  { name: "Rose", primary: "#ff91b5", secondary: "#482437", glow: "#e76e9c" },
  { name: "Ruby", primary: "#ff777e", secondary: "#481f2b", glow: "#e64f5e" },
  { name: "Silver", primary: "#d4e1e8", secondary: "#34434d", glow: "#9db4c2" },
  { name: "Gold", primary: "#f4d27c", secondary: "#4a3b1e", glow: "#d8b34d" },
  { name: "Arctic", primary: "#a8f1ee", secondary: "#183e47", glow: "#6edbd7" }
];

const layouts = [
  "Classic",
  "Minimal",
  "Modern",
  "Corporate",
  "Elegant",
  "Bold",
  "Compact",
  "Centered"
];

const finishes = [
  "Glass",
  "Matte",
  "Metallic",
  "Holographic",
  "Carbon",
  "Glossy",
  "Frosted",
  "Ceramic",
  "Neon",
  "Classic"
];

const environments = [
  "studio",
  "city",
  "sunset",
  "forest",
  "warehouse",
  "lobby",
  "night",
  "dawn",
  "dusk",
  "neutral"
];

const backgrounds = [
  "Glow",
  "Particles",
  "Grid",
  "Stars",
  "Aurora",
  "Rings",
  "Waves",
  "Nebula",
  "Minimal",
  "Dark"
];

const environmentConfig = {
  studio: {
    preset: "studio",
    background: "#071827",
    ambient: 1.2,
    directional: 3.5,
    point: 2.5,
    primary: "#57dce8",
    secondary: "#3289ed"
  },
  city: {
    preset: "city",
    background: "#080b20",
    ambient: 0.9,
    directional: 2.8,
    point: 3.5,
    primary: "#448aff",
    secondary: "#a855f7"
  },
  sunset: {
    preset: "sunset",
    background: "#241326",
    ambient: 1.1,
    directional: 3.2,
    point: 3,
    primary: "#ff9c52",
    secondary: "#ffcf70"
  },
  forest: {
    preset: "forest",
    background: "#061d19",
    ambient: 1.2,
    directional: 2.7,
    point: 2.5,
    primary: "#54e6a5",
    secondary: "#a3e635"
  },
  warehouse: {
    preset: "warehouse",
    background: "#17191e",
    ambient: 0.9,
    directional: 4,
    point: 2.5,
    primary: "#ffb45c",
    secondary: "#60a5fa"
  },
  lobby: {
    preset: "apartment",
    background: "#241d13",
    ambient: 1.3,
    directional: 3.2,
    point: 2.8,
    primary: "#f4d27c",
    secondary: "#fff0c2"
  },
  night: {
    preset: "night",
    background: "#08091d",
    ambient: 0.7,
    directional: 2,
    point: 3.5,
    primary: "#657bff",
    secondary: "#bd75ff"
  },
  dawn: {
    preset: "dawn",
    background: "#261b2b",
    ambient: 1.1,
    directional: 3,
    point: 2.5,
    primary: "#ffb6a0",
    secondary: "#9bafff"
  },
  dusk: {
    preset: "sunset",
    background: "#21152c",
    ambient: 1,
    directional: 2.8,
    point: 3,
    primary: "#ff7c88",
    secondary: "#8e75ef"
  },
  neutral: {
    preset: "studio",
    background: "#18232b",
    ambient: 1.2,
    directional: 3,
    point: 2,
    primary: "#d4e1e8",
    secondary: "#9db4c2"
  }
};

const initialCard = {
  name: "",
  designation: "",
  company: "",
  phone: "",
  email: "",
  website: "",
  location: "",
  linkedin: "",
  instagram: ""
};

const demoCard = {
  name: "CardVista Demo",
  designation: "Creative Designer",
  company: "CardVista Studio",
  phone: "+91 0000000000",
  email: "hello@cardvista.demo",
  website: "https://cardvista.demo",
  location: "Digital Business Studio",
  linkedin: "https://linkedin.com",
  instagram: "https://instagram.com"
};

function getCardId(card, index) {
  return String(card._id || card.id || `card-${index}`);
}

function getEnvironmentPreset(environment) {
  return environmentConfig[environment]?.preset || "studio";
}

function getSafeUrl(value) {
  if (!value) return "";

  const trimmed = String(value).trim();

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return `https://${trimmed}`;
}

function getShareCardFromUrl() {
  try {
    const hash = window.location.hash;

    if (!hash.startsWith("#card=")) {
      return null;
    }

    const encoded = hash.slice(6);
    const parsed = JSON.parse(decodeURIComponent(encoded));

    if (!parsed || typeof parsed !== "object") {
      return null;
    }

    return {
      ...initialCard,
      ...parsed
    };
  } catch {
    return null;
  }
}

function CardSide({
  card,
  theme,
  layout,
  back = false,
  thickness = 0.12
}) {
  const primary = theme.primary;
  const sideOffset = thickness / 2 + 0.008;

  const nameSize =
    layout === "Bold" ? 0.27 :
    layout === "Compact" ? 0.17 :
    layout === "Minimal" ? 0.19 : 0.22;

  const fields = [
    ["PHONE", card.phone],
    ["EMAIL", card.email],
    ["WEBSITE", card.website],
    ["LOCATION", card.location],
    ["LINKEDIN", card.linkedin],
    ["INSTAGRAM", card.instagram]
  ];

  return (
    <group
      position={[0, 0, back ? -sideOffset : sideOffset]}
      rotation={[0, back ? Math.PI : 0, 0]}
    >
      <mesh position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[3.78, 2.22]} />
        <meshBasicMaterial
          color={theme.secondary}
          transparent
          opacity={0.98}
          side={2}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[-1.83, 0, 0.008]}>
        <boxGeometry args={[0.035, 2.12, 0.012]} />
        <meshBasicMaterial color={primary} />
      </mesh>

      {!back ? (
        <group>
          <Text
            position={[-1.58, 0.85, 0.02]}
            fontSize={0.12}
            color={primary}
            anchorX="left"
            letterSpacing={0.08}
          >
            CARDVISTA
          </Text>

          <Text
            position={[1.58, 0.85, 0.02]}
            fontSize={0.075}
            color="#9bb5c1"
            anchorX="right"
          >
            DIGITAL CARD
          </Text>

          <mesh position={[0, 0.30, 0.015]}>
            <circleGeometry args={[0.30, 48]} />
            <meshBasicMaterial color={primary} />
          </mesh>

          <Text
            position={[0, 0.25, 0.03]}
            fontSize={0.20}
            color="#09202a"
            anchorX="center"
          >
            {card.name?.trim()?.charAt(0)?.toUpperCase() || "C"}
          </Text>

          <Text
            position={[0, -0.20, 0.025]}
            fontSize={nameSize}
            maxWidth={3.2}
            textAlign="center"
            color="#f3fcff"
            anchorX="center"
          >
            {card.name || "Your Name"}
          </Text>

          <Text
            position={[0, -0.51, 0.025]}
            fontSize={0.12}
            maxWidth={3.1}
            textAlign="center"
            color={primary}
            anchorX="center"
          >
            {card.designation || "Your Designation"}
          </Text>

          <Text
            position={[0, -0.74, 0.025]}
            fontSize={0.105}
            maxWidth={3.1}
            textAlign="center"
            color="#a9c0ca"
            anchorX="center"
          >
            {card.company || "Your Company"}
          </Text>

          <mesh position={[0, -0.98, 0.015]}>
            <boxGeometry args={[1.15, 0.018, 0.01]} />
            <meshBasicMaterial color={primary} />
          </mesh>
        </group>
      ) : (
        <group>
          <Text
            position={[-1.58, 0.86, 0.02]}
            fontSize={0.12}
            color={primary}
            anchorX="left"
            letterSpacing={0.05}
          >
            CONTACT DETAILS
          </Text>

          <Text
            position={[-1.58, 0.57, 0.02]}
            fontSize={0.19}
            color="#f3fcff"
            anchorX="left"
          >
            Get in touch
          </Text>

          {fields.map(([label, value], index) => {
            const x = index % 2 === 0 ? -1.55 : 0.15;
            const y = 0.12 - Math.floor(index / 2) * 0.48;

            return (
              <group key={label} position={[x, y, 0.025]}>
                <Text
                  fontSize={0.075}
                  color={primary}
                  anchorX="left"
                >
                  {label}
                </Text>

                <Text
                  position={[0, -0.15, 0]}
                  fontSize={0.085}
                  color="#d5e5eb"
                  anchorX="left"
                  maxWidth={1.55}
                >
                  {value || "Not added"}
                </Text>
              </group>
            );
          })}

          <Text
            position={[1.55, -1.02, 0.025]}
            fontSize={0.07}
            color={primary}
            anchorX="right"
          >
            CARDVISTA
          </Text>
        </group>
      )}
    </group>
  );
}

function BusinessCard({
  card,
  theme,
  layout,
  finish,
  autoRotate,
  flipped,
  scale,
  thickness
}) {
  const group = useRef();

  useFrame((state, delta) => {
    if (!group.current) return;

    const targetY = flipped ? Math.PI : 0;

    if (autoRotate && !flipped) {
      group.current.rotation.y += delta * 0.3;
    } else {
      const currentY = group.current.rotation.y;
      const difference = Math.atan2(
        Math.sin(targetY - currentY),
        Math.cos(targetY - currentY)
      );

      group.current.rotation.y +=
        difference * Math.min(1, delta * 5);
    }

    group.current.rotation.x +=
      (-state.pointer.y * 0.10 - group.current.rotation.x) *
      Math.min(1, delta * 3);

    group.current.rotation.z +=
      (state.pointer.x * 0.035 - group.current.rotation.z) *
      Math.min(1, delta * 3);
  });

  const materialSettings = useMemo(() => {
    const settings = {
      Glass: { metalness: 0.3, roughness: 0.18, opacity: 0.94 },
      Matte: { metalness: 0.05, roughness: 0.9, opacity: 1 },
      Metallic: { metalness: 0.85, roughness: 0.25, opacity: 1 },
      Holographic: { metalness: 0.8, roughness: 0.15, opacity: 1 },
      Carbon: { metalness: 0.45, roughness: 0.75, opacity: 1 },
      Glossy: { metalness: 0.5, roughness: 0.08, opacity: 1 },
      Frosted: { metalness: 0.2, roughness: 0.5, opacity: 0.92 },
      Ceramic: { metalness: 0.2, roughness: 0.3, opacity: 1 },
      Neon: { metalness: 0.5, roughness: 0.2, opacity: 1 },
      Classic: { metalness: 0.15, roughness: 0.45, opacity: 1 }
    };

    return settings[finish] || settings.Glass;
  }, [finish]);

  const clearcoat =
    finish === "Glossy" || finish === "Glass" || finish === "Holographic"
      ? 1
      : finish === "Ceramic"
        ? 0.8
        : 0.25;

  return (
    <Float
      speed={1.2}
      rotationIntensity={0.025}
      floatIntensity={0.10}
    >
      <group ref={group} scale={scale}>
        <RoundedBox
          args={[3.9, 2.35, thickness]}
          radius={0.13}
          smoothness={8}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color={theme.secondary}
            metalness={materialSettings.metalness}
            roughness={materialSettings.roughness}
            transparent={materialSettings.opacity < 1}
            opacity={materialSettings.opacity}
            clearcoat={clearcoat}
            clearcoatRoughness={0.15}
            envMapIntensity={2}
          />
        </RoundedBox>

        <CardSide
          card={card}
          theme={theme}
          layout={layout}
          thickness={thickness}
        />

        <CardSide
          card={card}
          theme={theme}
          layout={layout}
          thickness={thickness}
          back
        />
      </group>
    </Float>
  );
}

function EnvironmentDecorations({ environment, config }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 65 }, (_, i) => ({
        position: [
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 7,
          -2 - Math.random() * 5
        ],
        size: 0.012 + Math.random() * 0.025
      })),
    [environment]
  );

  const ringRef = useRef();

  useFrame((state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -2.25, 0]}
        receiveShadow
      >
        <planeGeometry args={[35, 35]} />
        <meshStandardMaterial
          color={config.background}
          metalness={0.55}
          roughness={0.35}
        />
      </mesh>

      <group position={[0, -2.12, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.3, 2.36, 96]} />
          <meshBasicMaterial
            color={config.primary}
            transparent
            opacity={0.8}
          />
        </mesh>

        <mesh
          ref={ringRef}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[2.65, 2.68, 96]} />
          <meshBasicMaterial
            color={config.secondary}
            transparent
            opacity={0.65}
          />
        </mesh>

        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.05, 3.07, 96]} />
          <meshBasicMaterial
            color={config.primary}
            transparent
            opacity={0.25}
          />
        </mesh>
      </group>

      {particles.map((particle, index) => (
        <mesh
          key={index}
          position={particle.position}
        >
          <sphereGeometry args={[particle.size, 8, 8]} />
          <meshBasicMaterial
            color={
              index % 2 === 0
                ? config.primary
                : config.secondary
            }
            transparent
            opacity={0.65}
          />
        </mesh>
      ))}

      {environment === "lobby" &&
        [-5, 5].map((x) => (
          <mesh
            key={x}
            position={[x, 0, -4]}
          >
            <boxGeometry args={[0.3, 5, 0.3]} />
            <meshStandardMaterial
              color="#b49b71"
              metalness={0.6}
              roughness={0.25}
            />
          </mesh>
        ))}

      {environment === "warehouse" &&
        [-4, 4].map((x) => (
          <mesh
            key={x}
            position={[x, 1, -4]}
          >
            <boxGeometry args={[0.15, 5, 0.15]} />
            <meshStandardMaterial
              color="#59616b"
              metalness={0.8}
              roughness={0.4}
            />
          </mesh>
        ))}

      {environment === "forest" &&
        [-5, -3, 3, 5].map((x) => (
          <group key={x} position={[x, -0.4, -4]}>
            <mesh position={[0, 1.2, 0]}>
              <coneGeometry args={[0.9, 2.5, 8]} />
              <meshStandardMaterial
                color="#174b32"
                roughness={0.9}
              />
            </mesh>

            <mesh position={[0, -0.4, 0]}>
              <cylinderGeometry args={[0.12, 0.18, 1.5, 8]} />
              <meshStandardMaterial color="#513a2a" />
            </mesh>
          </group>
        ))}

      {environment === "city" &&
        [-5, -3.5, 3.5, 5].map((x, index) => (
          <group key={x} position={[x, -0.1, -5]}>
            <mesh position={[0, 1.3, 0]}>
              <boxGeometry
                args={[
                  0.8,
                  2.5 + (index % 2) * 1.5,
                  0.8
                ]}
              />
              <meshStandardMaterial
                color="#17243c"
                metalness={0.7}
                roughness={0.3}
              />
            </mesh>
          </group>
        ))}

      {environment === "studio" && (
        <group position={[0, 1.5, -4]}>
          <mesh>
            <torusGeometry args={[2.7, 0.018, 8, 100]} />
            <meshBasicMaterial
              color={config.primary}
              transparent
              opacity={0.55}
            />
          </mesh>
        </group>
      )}

      {environment === "night" && (
        <group position={[0, 3.2, -5]}>
          <mesh>
            <sphereGeometry args={[0.38, 32, 32]} />
            <meshBasicMaterial
              color="#b6baff"
              transparent
              opacity={0.8}
            />
          </mesh>
        </group>
      )}

      {environment === "sunset" && (
        <group position={[0, 2.5, -6]}>
          <mesh>
            <circleGeometry args={[1.15, 64]} />
            <meshBasicMaterial
              color="#ff9c52"
              transparent
              opacity={0.75}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}

function Scene({
  card,
  theme,
  layout,
  finish,
  autoRotate,
  flipped,
  scale,
  environment,
  thickness
}) {
  const config =
    environmentConfig[environment] ||
    environmentConfig.studio;

  return (
    <>
      <ambientLight intensity={config.ambient} />

      <hemisphereLight
        skyColor={config.secondary}
        groundColor={config.background}
        intensity={0.8}
      />

      <directionalLight
        position={[4, 7, 5]}
        intensity={config.directional}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={20}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0002}
      />

      <pointLight
        position={[-4, 2, 3]}
        intensity={config.point}
        color={config.primary}
        distance={12}
        decay={2}
      />

      <pointLight
        position={[4, 3, -3]}
        intensity={2.5}
        color={config.secondary}
        distance={12}
        decay={2}
      />

      <spotLight
        position={[0, 6, 3]}
        intensity={2.5}
        angle={0.6}
        penumbra={0.8}
        distance={15}
        color={config.primary}
      />

      <Suspense fallback={null}>
        <Environment
          key={environment}
          preset={config.preset}
          resolution={512}
          background={false}
          environmentIntensity={1.8}
        />
      </Suspense>

      <EnvironmentDecorations
        environment={environment}
        config={config}
      />

      <BusinessCard
        card={card}
        theme={theme}
        layout={layout}
        finish={finish}
        autoRotate={autoRotate}
        flipped={flipped}
        scale={scale}
        thickness={thickness}
      />

      <ContactShadows
        position={[0, -2.08, 0]}
        opacity={0.65}
        scale={6}
        blur={2.5}
        far={5}
        resolution={512}
        color="#02080d"
      />

      <OrbitControls
        makeDefault
        enablePan={false}
        enableRotate
        enableZoom
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.75}
        zoomSpeed={0.8}
        minDistance={4}
        maxDistance={9}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.7}
      />
    </>
  );
}

function drawCardSide(ctx, card, theme, side, width, height) {
  const primary = theme.primary;
  const secondary = theme.secondary;

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, secondary);
  gradient.addColorStop(1, "#071923");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = primary;
  ctx.fillRect(0, 0, 18, height);

  ctx.textBaseline = "middle";

  if (side === "front") {
    ctx.textAlign = "left";
    ctx.fillStyle = primary;
    ctx.font = "bold 28px Arial";
    ctx.fillText("CARDVISTA", 65, 75);

    ctx.textAlign = "right";
    ctx.fillStyle = "#9bb5c1";
    ctx.font = "18px Arial";
    ctx.fillText("DIGITAL CARD", width - 65, 75);

    ctx.beginPath();
    ctx.arc(width / 2, 210, 58, 0, Math.PI * 2);
    ctx.fillStyle = primary;
    ctx.fill();

    ctx.textAlign = "center";
    ctx.fillStyle = "#09202a";
    ctx.font = "bold 44px Arial";
    ctx.fillText(
      (card.name || "C").trim().charAt(0).toUpperCase(),
      width / 2,
      214
    );

    ctx.fillStyle = "#f3fcff";
    ctx.font = "bold 38px Arial";
    ctx.fillText(card.name || "Your Name", width / 2, 330, width - 100);

    ctx.fillStyle = primary;
    ctx.font = "23px Arial";
    ctx.fillText(
      card.designation || "Your Designation",
      width / 2,
      390,
      width - 100
    );

    ctx.fillStyle = "#a9c0ca";
    ctx.font = "20px Arial";
    ctx.fillText(
      card.company || "Your Company",
      width / 2,
      440,
      width - 100
    );

    ctx.fillStyle = primary;
    ctx.fillRect(width / 2 - 75, 485, 150, 4);
  } else {
    ctx.textAlign = "left";
    ctx.fillStyle = primary;
    ctx.font = "bold 25px Arial";
    ctx.fillText("CONTACT DETAILS", 65, 75);

    ctx.fillStyle = "#f3fcff";
    ctx.font = "bold 36px Arial";
    ctx.fillText("Get in touch", 65, 125);

    const fields = [
      ["PHONE", card.phone],
      ["EMAIL", card.email],
      ["WEBSITE", card.website],
      ["LOCATION", card.location],
      ["LINKEDIN", card.linkedin],
      ["INSTAGRAM", card.instagram]
    ];

    fields.forEach(([label, value], index) => {
      const x = index % 2 === 0 ? 65 : 510;
      const y = 205 + Math.floor(index / 2) * 105;

      ctx.fillStyle = primary;
      ctx.font = "bold 17px Arial";
      ctx.fillText(label, x, y);

      ctx.fillStyle = "#d5e5eb";
      ctx.font = "17px Arial";
      ctx.fillText(value || "Not added", x, y + 35, 390);
    });

    ctx.textAlign = "right";
    ctx.fillStyle = primary;
    ctx.font = "bold 18px Arial";
    ctx.fillText("CARDVISTA", width - 65, height - 40);
  }
}

function Arsimulation() {
  const navigate = useNavigate();
  const viewerRef = useRef(null);
  const videoRef = useRef(null);
  const cameraStreamRef = useRef(null);

  const [cards, setCards] = useState([]);
  const [selectedCardId, setSelectedCardId] = useState("");
  const [sharedCard, setSharedCard] = useState(getShareCardFromUrl);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [themeIndex, setThemeIndex] = useState(0);
  const [layout, setLayout] = useState("Classic");
  const [environment, setEnvironment] = useState("studio");
  const [background, setBackground] = useState("Glow");
  const [finish, setFinish] = useState("Glass");
  const [thickness, setThickness] = useState(0.12);

  const [autoRotate, setAutoRotate] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [scale, setScale] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);

  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [cameraError, setCameraError] = useState("");

  const selectedCard = useMemo(
    () => cards.find((item) => item.__cardId === selectedCardId) || null,
    [cards, selectedCardId]
  );

  const previewCard = sharedCard || selectedCard || demoCard;
  const selectedTheme = themes[themeIndex];

  const loadCards = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${apiUrl}/api/cards`);

      if (!response.ok) {
        throw new Error(
          `Unable to load saved cards. Server returned ${response.status}.`
        );
      }

      const data = await response.json();

      const list = Array.isArray(data)
        ? data
        : Array.isArray(data.cards)
          ? data.cards
          : [];

      const normalizedCards = list.map((item, index) => ({
        ...initialCard,
        ...item,
        __cardId: getCardId(item, index)
      }));

      setCards(normalizedCards);

      setSelectedCardId((previousId) => {
        const exists = normalizedCards.some(
          (item) => item.__cardId === previousId
        );

        return exists
          ? previousId
          : normalizedCards[0]?.__cardId || "";
      });
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
      setCards([]);
      setSelectedCardId("");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCards();
  }, [loadCards]);

  useEffect(() => {
    const handleHashChange = () => {
      setSharedCard(getShareCardFromUrl());
    };

    const handleFullscreenChange = () => {
      setFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener("hashchange", handleHashChange);
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const stream = cameraStreamRef.current;

    if (cameraEnabled && video && stream) {
      video.srcObject = stream;

      video.play().catch(() => {
        setCameraError("Unable to play the camera preview.");
      });
    }

    if (!cameraEnabled && video) {
      video.srcObject = null;
    }
  }, [cameraEnabled]);

  const stopCamera = useCallback(() => {
    cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
    cameraStreamRef.current = null;
    setCameraEnabled(false);
    setCameraLoading(false);
  }, []);

  useEffect(() => {
    return () => {
      cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const startCamera = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError("Camera access requires HTTPS and browser support.");
      return;
    }

    try {
      setCameraLoading(true);
      setCameraError("");

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      cameraStreamRef.current = stream;
      setCameraEnabled(true);
    } catch (cameraException) {
      setCameraError(
        cameraException.name === "NotAllowedError"
          ? "Please allow camera permission in your browser."
          : cameraException.name === "NotFoundError"
            ? "No compatible camera was found on this device."
            : "Unable to start the camera. Please check your device."
      );
    } finally {
      setCameraLoading(false);
    }
  };

  const toggleCamera = () => {
    if (cameraEnabled) {
      stopCamera();
      setCameraError("");
    } else {
      startCamera();
    }
  };

  const handleCardSelect = (event) => {
    setSelectedCardId(event.target.value);
    setSharedCard(null);
    setFlipped(false);
    setScale(1);

    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}`
    );
  };

  const resetCustomization = () => {
    setThemeIndex(0);
    setLayout("Classic");
    setEnvironment("studio");
    setBackground("Glow");
    setFinish("Glass");
    setThickness(0.12);
    setScale(1);
    setFlipped(false);
    setAutoRotate(true);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await viewerRef.current?.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      setError("Fullscreen mode is not available in this browser.");
    }
  };

  const downloadCard = () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      setError("PNG export is not supported by this browser.");
      return;
    }

    const cardWidth = 1200;
    const cardHeight = 700;
    const gap = 50;
    const padding = 50;

    canvas.width = cardWidth * 2 + gap + padding * 2;
    canvas.height = cardHeight + padding * 2;

    ctx.fillStyle = "#07121c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(padding, padding);
    drawCardSide(
      ctx,
      previewCard,
      selectedTheme,
      "front",
      cardWidth,
      cardHeight
    );
    ctx.restore();

    ctx.save();
    ctx.translate(padding + cardWidth + gap, padding);
    drawCardSide(
      ctx,
      previewCard,
      selectedTheme,
      "back",
      cardWidth,
      cardHeight
    );
    ctx.restore();

    const link = document.createElement("a");

    link.download = `${(previewCard.name || "cardvista-card")
      .trim()
      .replace(/[^a-z0-9-_]/gi, "-")
      .toLowerCase()}-both-sides.png`;

    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const shareCard = async () => {
    try {
      const shareData = { ...previewCard };
      delete shareData.__cardId;

      const encoded = encodeURIComponent(JSON.stringify(shareData));
      const shareUrl = `${window.location.origin}${window.location.pathname}${window.location.search}#card=${encoded}`;

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const input = document.createElement("textarea");
        input.value = shareUrl;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        input.remove();
      }

      window.history.replaceState(null, "", shareUrl);
      setSharedCard(shareData);
      setNotice("Shareable card link copied to clipboard.");
      window.setTimeout(() => setNotice(""), 3500);
    } catch {
      setError("Unable to create or copy the shareable link.");
    }
  };

  const contactLinks = [
    {
      label: "Phone",
      value: previewCard.phone,
      href: previewCard.phone ? `tel:${previewCard.phone}` : "",
      icon: <FaPhone />
    },
    {
      label: "Email",
      value: previewCard.email,
      href: previewCard.email ? `mailto:${previewCard.email}` : "",
      icon: <FaEnvelope />
    },
    {
      label: "Website",
      value: previewCard.website,
      href: previewCard.website ? getSafeUrl(previewCard.website) : "",
      icon: <FaGlobe />
    },
    {
      label: "Instagram",
      value: previewCard.instagram,
      href: previewCard.instagram ? getSafeUrl(previewCard.instagram) : "",
      icon: <FaInstagram />
    },
    {
      label: "LinkedIn",
      value: previewCard.linkedin,
      href: previewCard.linkedin ? getSafeUrl(previewCard.linkedin) : "",
      icon: <FaLinkedin />
    }
  ];

  return (
    <section className={`ar-section ${fullscreen ? "ar-fullscreen" : ""}`}>
      <div className="ar-container">
        <header className="ar-topbar">
          <button
            type="button"
            className="ar-back-button"
            onClick={() => navigate("/dashboard")}
          >
            <FaArrowLeft />
            Dashboard
          </button>

          <div className="ar-brand-status">
            <span className="ar-status-dot" />
            CARDVISTA STUDIO
          </div>
        </header>

        <div className="ar-page-heading">
          <div className="ar-eyebrow">
            <FaCube />
            INTERACTIVE CARD DESIGN
          </div>

          <h1>
            Explore Your <span>3D Card</span>
          </h1>

          <p>
            Select a saved digital card or explore the CardVista demo.
            Customize the design, inspect both sides and share your card.
          </p>
        </div>

        {error && (
          <div className="ar-alert" role="alert">
            <FaExclamationCircle />
            <span>{error}</span>
            <button type="button" onClick={loadCards}>
              Retry
            </button>
          </div>
        )}

        {notice && (
          <div className="ar-notice" role="status">
            <FaCheckCircle />
            {notice}
          </div>
        )}

        <div className="ar-workspace">
          <main className="ar-preview-column">
            <section className="ar-panel ar-viewer-panel">
              <div className="ar-panel-heading">
                <div>
                  <span className="ar-panel-kicker">LIVE 3D EXPERIENCE</span>
                  <h2>Card Preview</h2>
                </div>

                <span className="ar-live-indicator">
                  <i />
                  LIVE PREVIEW
                </span>
              </div>

              <div
                className={`ar-viewer ar-background-${background.toLowerCase()} ar-environment-${environment}`}
                ref={viewerRef}
              >
                <div className="ar-viewer-grid" />
                <div className="ar-viewer-glow" />

                <video
                  ref={videoRef}
                  className={`ar-camera-video ${cameraEnabled ? "active" : ""}`}
                  autoPlay
                  muted
                  playsInline
                />

                <div className="ar-viewer-top-label">
                  <span>
                    <FaCube />
                    3D CARD
                  </span>
                  <span>
                    {selectedCard
                      ? "DATABASE CARD"
                      : sharedCard
                        ? "SHARED CARD"
                        : "CARDVISTA DEMO"}
                  </span>
                </div>

                <div className="ar-canvas">
                  <Canvas
                    shadows
                    camera={{ position: [0, 0, 6.4], fov: 40 }}
                    dpr={[1, 1.5]}
                    gl={{
                      antialias: true,
                      alpha: true,
                      powerPreference: "high-performance"
                    }}
                  >
                    <Suspense fallback={null}>
                      <Scene
                        card={previewCard}
                        theme={selectedTheme}
                        layout={layout}
                        finish={finish}
                        autoRotate={autoRotate}
                        flipped={flipped}
                        scale={scale}
                        environment={environment}
                        thickness={thickness}
                      />
                    </Suspense>
                  </Canvas>
                </div>

                {loading && (
                  <div className="ar-loading-overlay">
                    <div className="ar-loading-spinner" />
                    <span>Loading your card...</span>
                  </div>
                )}

                <div className="ar-viewer-bottom-label">
                  <span>{flipped ? "BACK SIDE" : "FRONT SIDE"}</span>
                  <span>{finish.toUpperCase()} FINISH</span>
                </div>

                <button
                  type="button"
                  className="ar-fullscreen-button"
                  onClick={toggleFullscreen}
                  aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                >
                  {fullscreen ? <FaCompress /> : <FaExpand />}
                </button>
              </div>

              <div className="ar-camera-controls">
                <button
                  type="button"
                  className={`ar-camera-button ${cameraEnabled ? "camera-active" : ""}`}
                  onClick={toggleCamera}
                  disabled={cameraLoading}
                >
                  {cameraLoading ? (
                    <span className="ar-button-spinner" />
                  ) : (
                    <FaCamera />
                  )}

                  {cameraLoading
                    ? "Starting Camera..."
                    : cameraEnabled
                      ? "Stop AR Camera"
                      : "Start AR Camera"}
                </button>

                <div className="ar-contact-links">
                  {contactLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href || undefined}
                      target={
                        ["Website", "Instagram", "LinkedIn"].includes(item.label)
                          ? "_blank"
                          : undefined
                      }
                      rel="noreferrer"
                      title={
                        item.value
                          ? `${item.label}: ${item.value}`
                          : `${item.label} not added`
                      }
                      aria-label={item.label}
                      className={!item.href ? "disabled" : ""}
                      onClick={(event) => {
                        if (!item.href) {
                          event.preventDefault();
                        }
                      }}
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>
              </div>

              {cameraError && (
                <p className="ar-camera-error" role="alert">
                  <FaExclamationCircle />
                  {cameraError}
                </p>
              )}

              <div className="ar-viewer-controls">
                <button
                  type="button"
                  onClick={() => setFlipped((value) => !value)}
                >
                  <FaSyncAlt />
                  Flip Card
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setScale((value) =>
                      Math.max(0.65, +(value - 0.1).toFixed(2))
                    )
                  }
                >
                  <FaMinus />
                  Zoom Out
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setScale((value) =>
                      Math.min(1.5, +(value + 0.1).toFixed(2))
                    )
                  }
                >
                  <FaPlus />
                  Zoom In
                </button>

                <button
                  type="button"
                  onClick={() => setAutoRotate((value) => !value)}
                >
                  {autoRotate ? <FaPause /> : <FaPlay />}
                  {autoRotate ? "Pause" : "Rotate"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setScale(1);
                    setFlipped(false);
                  }}
                >
                  <FaRedo />
                  Reset View
                </button>
              </div>

              <div className="ar-action-buttons">
                <button type="button" onClick={downloadCard}>
                  <FaDownload />
                  Download Both Sides (PNG)
                </button>

                <button type="button" onClick={shareCard}>
                  <FaShareAlt />
                  Copy Shareable Link
                </button>
              </div>
            </section>
          </main>

          <aside className="ar-customize-column">
            <section className="ar-panel ar-settings-panel">
              <div className="ar-panel-heading">
                <div>
                  <span className="ar-panel-kicker">CARD & DESIGN SETTINGS</span>
                  <h2>Customize Your Card</h2>
                </div>
                <FaPalette className="ar-heading-icon" />
              </div>

              <div className="ar-setting-group ar-card-selector">
                <label htmlFor="ar-card-select">
                  Select Saved Digital Card
                </label>

                <select
                  id="ar-card-select"
                  className="ar-select"
                  value={selectedCardId}
                  onChange={handleCardSelect}
                >
                  <option value="">
                    {loading ? "Loading saved cards..." : "CardVista Demo"}
                  </option>

                  {cards.map((item, index) => (
                    <option key={item.__cardId} value={item.__cardId}>
                      {item.name || `Digital Card ${index + 1}`}
                    </option>
                  ))}
                </select>

                {loading ? (
                  <p className="ar-muted-text">
                    Loading cards from your database...
                  </p>
                ) : selectedCard ? (
                  <p className="ar-selection-status">
                    <FaCheckCircle />
                    Showing a card saved in your database.
                  </p>
                ) : sharedCard ? (
                  <p className="ar-selection-status">
                    <FaCheckCircle />
                    Showing a card opened from a shareable link.
                  </p>
                ) : (
                  <p className="ar-muted-text">
                    No saved card selected. Showing the CardVista Demo sample.
                  </p>
                )}
              </div>

              <div className="ar-settings-grid">
                <div className="ar-setting-group">
                  <label htmlFor="ar-layout">Card Layout</label>
                  <select
                    id="ar-layout"
                    className="ar-select"
                    value={layout}
                    onChange={(event) => setLayout(event.target.value)}
                  >
                    {layouts.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ar-setting-group">
                  <label htmlFor="ar-theme">Color Theme</label>
                  <select
                    id="ar-theme"
                    className="ar-select"
                    value={themeIndex}
                    onChange={(event) => setThemeIndex(Number(event.target.value))}
                  >
                    {themes.map((item, index) => (
                      <option key={item.name} value={index}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ar-setting-group">
                  <label htmlFor="ar-finish">Card Finish</label>
                  <select
                    id="ar-finish"
                    className="ar-select"
                    value={finish}
                    onChange={(event) => setFinish(event.target.value)}
                  >
                    {finishes.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ar-setting-group">
                  <label htmlFor="ar-environment">3D Environment</label>
                  <select
                    id="ar-environment"
                    className="ar-select"
                    value={environment}
                    onChange={(event) => setEnvironment(event.target.value)}
                  >
                    {environments.map((item) => (
                      <option key={item} value={item}>
                        {item.charAt(0).toUpperCase() + item.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ar-setting-group ar-setting-full">
                  <label htmlFor="ar-background">Preview Background</label>
                  <select
                    id="ar-background"
                    className="ar-select"
                    value={background}
                    onChange={(event) => setBackground(event.target.value)}
                  >
                    {backgrounds.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ar-setting-group ar-setting-full ar-thickness-setting">
                  <div className="ar-slider-heading">
                    <label htmlFor="ar-thickness">Card Thickness</label>
                    <span>{thickness.toFixed(2)}</span>
                  </div>

                  <input
                    id="ar-thickness"
                    className="ar-thickness-slider"
                    type="range"
                    min="0.06"
                    max="0.28"
                    step="0.01"
                    value={thickness}
                    onChange={(event) => setThickness(Number(event.target.value))}
                  />

                  <div className="ar-slider-labels">
                    <span>Thin</span>
                    <span>Premium</span>
                    <span>Thick</span>
                  </div>
                </div>
              </div>

              <div className="ar-settings-footer">
                <button
                  type="button"
                  className="ar-reset-button"
                  onClick={resetCustomization}
                >
                  <FaRedo />
                  Reset Customization
                </button>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Arsimulation;