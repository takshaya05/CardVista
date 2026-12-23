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
  FaCamera,
  FaVolumeUp,
  FaStop
} from "react-icons/fa";

const apiUrl = (
  import.meta.env.VITE_API_URL ||
  "https://cardvista-server.onrender.com"
).replace(/\/$/, "");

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

const customizationOptions = {
  layout: [
    "Classic",
    "Modern",
    "Minimal",
    "Creative",
    "Premium",
    "Corporate",
    "Elegant",
    "Bold",
    "Compact",
    "Centered"
  ],
  orientation: ["Horizontal", "Vertical", "Square", "Portrait", "Landscape"],
  shape: ["Rounded Rectangle", "Rectangle", "Circle", "Oval", "Custom"],
  theme: [
    "Light",
    "Dark",
    "Glassmorphism",
    "Gradient",
    "Transparent",
    "Cyan",
    "Ocean",
    "Violet",
    "Emerald",
    "Amber",
    "Rose",
    "Ruby",
    "Silver",
    "Gold",
    "Arctic"
  ],
  finish: [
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
  ],
  animation: ["None", "Fade", "Slide", "Zoom", "Floating"],
  environment: [
    "Flat 2D",
    "3D Perspective",
    "Floating",
    "Rotating",
    "Interactive 3D",
    "Studio",
    "City",
    "Sunset",
    "Forest",
    "Warehouse",
    "Lobby",
    "Night",
    "Dawn",
    "Dusk",
    "Neutral"
  ],
  background: [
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
  ],
  cardColor: ["Default", "White", "Black", "Navy Blue", "Gradient", "Custom"],
  fontColor: ["Default", "Black", "White", "Grey", "Gold", "Custom"],
  fontStyle: ["Sans Serif", "Serif", "Modern", "Handwritten", "Decorative"],
  fontWeight: ["Regular", "Light", "Medium", "Semi Bold", "Bold"],
  fontSize: ["Extra Small", "Small", "Medium", "Large", "Extra Large"],
  voiceType: ["Male", "Female", "Child-like", "Professional", "Custom AI Voice"],
  readAloud: [
    "Disabled",
    "Entire Card",
    "Profile Details",
    "Contact Details",
    "Selected Sections"
  ],
  customReadAloud: [
    "Disabled",
    "Welcome Message",
    "Business Introduction",
    "Promotional Message",
    "Custom Text"
  ]
};

const optionLabels = {
  layout: "Card Layout",
  orientation: "Card Orientation",
  shape: "Card Shape",
  theme: "Card Theme",
  finish: "Card Finish",
  animation: "Animation Effect",
  environment: "3D Environment",
  background: "Preview Background",
  cardColor: "Card Color",
  fontColor: "Font Color",
  fontStyle: "Font Style",
  fontWeight: "Font Weight",
  fontSize: "Font Size",
  voiceType: "Voice Type",
  readAloud: "Card Read Aloud",
  customReadAloud: "Custom Sentence Read Aloud"
};

const defaultCustomization = {
  layout: "Classic",
  orientation: "Horizontal",
  shape: "Rounded Rectangle",
  theme: "Cyan",
  finish: "Glass",
  animation: "Floating",
  environment: "Studio",
  background: "Glow",
  cardColor: "Default",
  fontColor: "Default",
  fontStyle: "Sans Serif",
  fontWeight: "Regular",
  fontSize: "Medium",
  voiceType: "Professional",
  readAloud: "Entire Card",
  customReadAloud: "Disabled"
};

const namedThemes = {
  Cyan: { primary: "#57dce8", secondary: "#123c48", glow: "#37c8d8" },
  Ocean: { primary: "#5daeff", secondary: "#122e50", glow: "#3289ed" },
  Violet: { primary: "#b69aff", secondary: "#30234d", glow: "#9871ee" },
  Emerald: { primary: "#63e6b0", secondary: "#123c32", glow: "#36c992" },
  Amber: { primary: "#ffc66d", secondary: "#49351e", glow: "#e9a83f" },
  Rose: { primary: "#ff91b5", secondary: "#482437", glow: "#e76e9c" },
  Ruby: { primary: "#ff777e", secondary: "#481f2b", glow: "#e64f5e" },
  Silver: { primary: "#d4e1e8", secondary: "#34434d", glow: "#9db4c2" },
  Gold: { primary: "#f4d27c", secondary: "#4a3b1e", glow: "#d8b34d" },
  Arctic: { primary: "#a8f1ee", secondary: "#183e47", glow: "#6edbd7" },
  Light: { primary: "#172b3a", secondary: "#f4f8fb", glow: "#b9d5e5" },
  Dark: { primary: "#65dce8", secondary: "#101820", glow: "#37c8d8" },
  Glassmorphism: { primary: "#7ce8f4", secondary: "#1e3d4c", glow: "#37c8d8" },
  Gradient: { primary: "#c4a5ff", secondary: "#282044", glow: "#9871ee" },
  Transparent: { primary: "#75c9ff", secondary: "#173341", glow: "#3289ed" }
};

const cardColorOverrides = {
  White: { secondary: "#f4f8fb", defaultPrimary: "#172b3a" },
  Black: { secondary: "#101820", defaultPrimary: "#65dce8" },
  "Navy Blue": { secondary: "#102b4c", defaultPrimary: "#75c9ff" },
  Gradient: { secondary: "#282044", defaultPrimary: "#c4a5ff" }
};

const environmentConfig = {
  "Flat 2D": {
    preset: "studio",
    background: "#17232c",
    ambient: 1.25,
    directional: 3.0,
    point: 2.0,
    primary: "#57dce8",
    secondary: "#3289ed",
    decorated: false
  },
  "3D Perspective": {
    preset: "studio",
    background: "#071827",
    ambient: 1.2,
    directional: 3.2,
    point: 2.5,
    primary: "#57dce8",
    secondary: "#9871ee",
    decorated: false
  },
  Floating: {
    preset: "studio",
    background: "#101a31",
    ambient: 1.2,
    directional: 3.2,
    point: 2.5,
    primary: "#57dce8",
    secondary: "#9871ee",
    decorated: false
  },
  Rotating: {
    preset: "studio",
    background: "#1d1530",
    ambient: 1.2,
    directional: 3.2,
    point: 2.5,
    primary: "#b69aff",
    secondary: "#3289ed",
    decorated: false
  },
  "Interactive 3D": {
    preset: "studio",
    background: "#071827",
    ambient: 1.2,
    directional: 3.2,
    point: 2.5,
    primary: "#57dce8",
    secondary: "#9871ee",
    decorated: false
  },
  Studio: {
    preset: "studio",
    background: "#071827",
    ambient: 1.2,
    directional: 3.5,
    point: 2.5,
    primary: "#57dce8",
    secondary: "#3289ed",
    decorated: true
  },
  City: {
    preset: "city",
    background: "#080b20",
    ambient: 0.9,
    directional: 2.8,
    point: 3.5,
    primary: "#448aff",
    secondary: "#a855f7",
    decorated: true
  },
  Sunset: {
    preset: "sunset",
    background: "#241326",
    ambient: 1.1,
    directional: 3.2,
    point: 3,
    primary: "#ff9c52",
    secondary: "#ffcf70",
    decorated: true
  },
  Forest: {
    preset: "forest",
    background: "#061d19",
    ambient: 1.2,
    directional: 2.7,
    point: 2.5,
    primary: "#54e6a5",
    secondary: "#a3e635",
    decorated: true
  },
  Warehouse: {
    preset: "warehouse",
    background: "#17191e",
    ambient: 0.9,
    directional: 4,
    point: 2.5,
    primary: "#ffb45c",
    secondary: "#60a5fa",
    decorated: true
  },
  Lobby: {
    preset: "apartment",
    background: "#241d13",
    ambient: 1.3,
    directional: 3.2,
    point: 2.8,
    primary: "#f4d27c",
    secondary: "#fff0c2",
    decorated: true
  },
  Night: {
    preset: "night",
    background: "#08091d",
    ambient: 0.7,
    directional: 2,
    point: 3.5,
    primary: "#657bff",
    secondary: "#bd75ff",
    decorated: true
  },
  Dawn: {
    preset: "dawn",
    background: "#261b2b",
    ambient: 1.1,
    directional: 3,
    point: 2.5,
    primary: "#ffb6a0",
    secondary: "#9bafff",
    decorated: true
  },
  Dusk: {
    preset: "sunset",
    background: "#21152c",
    ambient: 1,
    directional: 2.8,
    point: 3,
    primary: "#ff7c88",
    secondary: "#8e75ef",
    decorated: true
  },
  Neutral: {
    preset: "studio",
    background: "#18232b",
    ambient: 1.2,
    directional: 3,
    point: 2,
    primary: "#d4e1e8",
    secondary: "#9db4c2",
    decorated: true
  }
};

const threeFontUrls = {
  "Sans Serif": {
    regular:
      "https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-400-normal.woff",
    bold:
      "https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-700-normal.woff"
  },
  Serif: {
    regular:
      "https://cdn.jsdelivr.net/fontsource/fonts/playfair-display@latest/latin-400-normal.woff",
    bold:
      "https://cdn.jsdelivr.net/fontsource/fonts/playfair-display@latest/latin-700-normal.woff"
  },
  Modern: {
    regular:
      "https://cdn.jsdelivr.net/fontsource/fonts/space-grotesk@latest/latin-400-normal.woff",
    bold:
      "https://cdn.jsdelivr.net/fontsource/fonts/space-grotesk@latest/latin-700-normal.woff"
  },
  Handwritten: {
    regular:
      "https://cdn.jsdelivr.net/fontsource/fonts/caveat@latest/latin-400-normal.woff",
    bold:
      "https://cdn.jsdelivr.net/fontsource/fonts/caveat@latest/latin-700-normal.woff"
  },
  Decorative: {
    regular:
      "https://cdn.jsdelivr.net/fontsource/fonts/cinzel@latest/latin-400-normal.woff",
    bold:
      "https://cdn.jsdelivr.net/fontsource/fonts/cinzel@latest/latin-700-normal.woff"
  }
};

const canvasFontFamilies = {
  "Sans Serif": "'Inter', Arial, sans-serif",
  Serif: "'Playfair Display', Georgia, serif",
  Modern: "'Space Grotesk', 'Trebuchet MS', sans-serif",
  Handwritten: "'Caveat', cursive",
  Decorative: "'Cinzel', Georgia, serif"
};

const canvasFontWeights = {
  Regular: 400,
  Light: 300,
  Medium: 500,
  "Semi Bold": 600,
  Bold: 700
};

const previewLetterSpacing = {
  "Sans Serif": 0,
  Serif: 0.015,
  Modern: 0.035,
  Handwritten: 0.01,
  Decorative: 0.045
};

function getThreeFontUrl(fontStyle, fontWeight) {
  const family = threeFontUrls[fontStyle] || threeFontUrls["Sans Serif"];
  const isHeavy = ["Semi Bold", "Bold"].includes(fontWeight);
  return isHeavy ? family.bold : family.regular;
}

function getCanvasFontFamily(fontStyle) {
  return canvasFontFamilies[fontStyle] || "Arial, sans-serif";
}

function getCanvasFontWeight(fontWeight) {
  return canvasFontWeights[fontWeight] || 400;
}

function getCardId(card, index) {
  return String(card._id || card.id || `card-${index}`);
}

function getSafeUrl(value) {
  if (!value) return "";
  const trimmed = String(value).trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function getSharePayloadFromUrl() {
  try {
    const hash = window.location.hash;
    if (!hash.startsWith("#card=")) return null;
    const parsed = JSON.parse(decodeURIComponent(hash.slice(6)));
    if (!parsed || typeof parsed !== "object") return null;

    if (parsed.card && typeof parsed.card === "object") {
      return {
        card: { ...initialCard, ...parsed.card },
        customization: parsed.customization
          ? { ...defaultCustomization, ...parsed.customization }
          : null,
        thickness:
          typeof parsed.thickness === "number" ? parsed.thickness : null,
        customCardColor:
          typeof parsed.customCardColor === "string"
            ? parsed.customCardColor
            : null,
        customFontColor:
          typeof parsed.customFontColor === "string"
            ? parsed.customFontColor
            : null
      };
    }

    return {
      card: { ...initialCard, ...parsed },
      customization: null,
      thickness: null,
      customCardColor: null,
      customFontColor: null
    };
  } catch {
    return null;
  }
}

function getCardDimensions(orientation, shape = "Rounded Rectangle") {
  let base;
  switch (orientation) {
    case "Vertical":
    case "Portrait":
      base = [2.35, 3.65];
      break;
    case "Square":
      base = [2.8, 2.8];
      break;
    case "Landscape":
    case "Horizontal":
    default:
      base = [3.9, 2.35];
      break;
  }

  if (shape === "Circle") {
    const diameter = Math.min(base[0], base[1]) * 1.15;
    return [diameter, diameter];
  }

  if (shape === "Oval") {
    return orientation === "Vertical" || orientation === "Portrait"
      ? [2.3, 3.6]
      : [3.85, 2.25];
  }

  return base;
}

function isLightColor(hex) {
  if (!hex || typeof hex !== "string" || !hex.startsWith("#")) return false;
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  if (full.length !== 6) return false;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62;
}

function getCardColors(customization, customCardColor, customFontColor) {
  const themePreset = namedThemes[customization.theme] || namedThemes.Cyan;
  let primary = themePreset.primary;
  let secondary = themePreset.secondary;
  const glow = themePreset.glow;

  if (customization.cardColor === "Custom") {
    secondary = customCardColor;
  } else if (cardColorOverrides[customization.cardColor]) {
    secondary = cardColorOverrides[customization.cardColor].secondary;
    if (customization.fontColor === "Default") {
      primary = cardColorOverrides[customization.cardColor].defaultPrimary;
    }
  }

  if (customization.fontColor === "Custom") {
    primary = customFontColor;
  } else if (customization.fontColor === "Black") {
    primary = "#111827";
  } else if (customization.fontColor === "White") {
    primary = "#ffffff";
  } else if (customization.fontColor === "Grey") {
    primary = "#9ca3af";
  } else if (customization.fontColor === "Gold") {
    primary = "#e9c46a";
  }

  const lightSurface = isLightColor(secondary);
  const bodyText =
    customization.fontColor === "Black"
      ? "#111827"
      : customization.fontColor === "White"
        ? "#ffffff"
        : customization.fontColor === "Grey"
          ? "#cbd5e1"
          : customization.fontColor === "Gold"
            ? "#fef3c7"
            : customization.fontColor === "Custom"
              ? customFontColor
              : lightSurface
                ? "#17212b"
                : "#f3fcff";

  const mutedText = lightSurface ? "#475569" : "#a9c0ca";

  return {
    primary,
    secondary,
    glow,
    bodyText,
    mutedText,
    lightSurface
  };
}

function CardSide({
  card,
  colors,
  customization,
  back = false,
  thickness = 0.12
}) {
  const [width, height] = getCardDimensions(
    customization.orientation,
    customization.shape
  );
  const isRound =
    customization.shape === "Circle" || customization.shape === "Oval";
  const vertical = width < height;
  const primary = colors.primary;
  const sideOffset = thickness / 2 + 0.008;

  const fontUrl = getThreeFontUrl(
    customization.fontStyle,
    customization.fontWeight
  );
  const boldFontUrl = getThreeFontUrl(customization.fontStyle, "Bold");
  const letterSpacing = previewLetterSpacing[customization.fontStyle] || 0;

  const weightScale =
    customization.fontWeight === "Bold"
      ? 1.07
      : customization.fontWeight === "Semi Bold"
        ? 1.04
        : customization.fontWeight === "Light"
          ? 0.94
          : 1;

  const layout = customization.layout;
  const isMinimal = layout === "Minimal";
  const isCenteredOnly = layout === "Centered";
  const isFramed = ["Premium", "Elegant"].includes(layout);

  const layoutOffset =
    layout === "Bold"
      ? 0.04
      : layout === "Compact"
        ? -0.035
        : isMinimal
          ? -0.015
          : 0;

  const baseNameSize =
    customization.fontSize === "Extra Small"
      ? 0.14
      : customization.fontSize === "Small"
        ? 0.18
        : customization.fontSize === "Large"
          ? 0.26
          : customization.fontSize === "Extra Large"
            ? 0.29
            : 0.21;

  const nameSize = Math.max(0.12, (baseNameSize + layoutOffset) * weightScale);

  const isLeftAligned =
    !vertical &&
    !isRound &&
    ["Corporate", "Modern", "Compact"].includes(layout);

  const anchorX = isLeftAligned ? "left" : "center";
  const contentX = isLeftAligned ? -(width / 2 - 0.34) : 0;

  const fields = [
    ["PHONE", card.phone],
    ["EMAIL", card.email],
    ["WEBSITE", card.website],
    ["LOCATION", card.location],
    ["LINKEDIN", card.linkedin],
    ["INSTAGRAM", card.instagram]
  ];

  const titleY = vertical ? 1.18 : isRound ? 0.66 : 0.86;
  const detailsY = vertical ? 0.65 : isRound ? 0.25 : 0.2;

  return (
    <group
      position={[0, 0, back ? -sideOffset : sideOffset]}
      rotation={[0, back ? Math.PI : 0, 0]}
    >
      {!isRound && !isMinimal && (
        <mesh position={[-(width / 2 - 0.09), 0, 0.008]}>
          <boxGeometry args={[0.032, height - 0.22, 0.012]} />
          <meshBasicMaterial color={primary} />
        </mesh>
      )}

      {!isRound && isFramed && (
        <group position={[0, 0, 0.006]}>
          <mesh position={[0, height / 2 - 0.11, 0]}>
            <boxGeometry args={[width - 0.26, 0.012, 0.008]} />
            <meshBasicMaterial color={primary} transparent opacity={0.65} />
          </mesh>
          <mesh position={[0, -(height / 2 - 0.11), 0]}>
            <boxGeometry args={[width - 0.26, 0.012, 0.008]} />
            <meshBasicMaterial color={primary} transparent opacity={0.65} />
          </mesh>
        </group>
      )}

      {!back ? (
        <group>
          <Text
            font={boldFontUrl}
            position={[isLeftAligned ? contentX : 0, titleY, 0.025]}
            fontSize={0.11}
            color={primary}
            anchorX={anchorX}
            letterSpacing={0.07}
          >
            CARDVISTA
          </Text>

          {!isLeftAligned && !isMinimal && !isCenteredOnly && (
            <Text
              font={fontUrl}
              position={[width / 2 - 0.24, titleY, 0.025]}
              fontSize={0.068}
              color={colors.mutedText}
              anchorX="right"
            >
              {layout.toUpperCase()}
            </Text>
          )}

          {!isMinimal && (
            <>
              <mesh
                position={[
                  isLeftAligned ? width / 2 - 0.56 : 0,
                  vertical ? 0.72 : isLeftAligned ? 0.12 : 0.3,
                  0.018
                ]}
              >
                <circleGeometry args={[isRound ? 0.21 : 0.28, 48]} />
                <meshBasicMaterial color={primary} />
              </mesh>

              <Text
                font={boldFontUrl}
                position={[
                  isLeftAligned ? width / 2 - 0.56 : 0,
                  vertical ? 0.68 : isLeftAligned ? 0.08 : 0.25,
                  0.03
                ]}
                fontSize={isRound ? 0.14 : 0.18}
                color={colors.secondary}
                anchorX="center"
              >
                {card.name?.trim()?.charAt(0)?.toUpperCase() || "C"}
              </Text>
            </>
          )}

          <Text
            font={fontUrl}
            position={[
              contentX,
              vertical
                ? isMinimal
                  ? 0.32
                  : 0.12
                : isLeftAligned
                  ? 0.24
                  : isMinimal
                    ? 0.06
                    : -0.18,
              0.025
            ]}
            fontSize={nameSize}
            maxWidth={isLeftAligned ? width - 1.3 : width - 0.44}
            textAlign={anchorX}
            color={colors.bodyText}
            anchorX={anchorX}
            letterSpacing={letterSpacing}
          >
            {card.name || "Your Name"}
          </Text>

          <Text
            font={fontUrl}
            position={[
              contentX,
              vertical
                ? isMinimal
                  ? -0.04
                  : -0.22
                : isLeftAligned
                  ? -0.12
                  : isMinimal
                    ? -0.26
                    : -0.49,
              0.025
            ]}
            fontSize={0.115 * weightScale}
            maxWidth={isLeftAligned ? width - 1.3 : width - 0.44}
            textAlign={anchorX}
            color={primary}
            anchorX={anchorX}
          >
            {card.designation || "Your Designation"}
          </Text>

          <Text
            font={fontUrl}
            position={[
              contentX,
              vertical
                ? isMinimal
                  ? -0.32
                  : -0.48
                : isLeftAligned
                  ? -0.38
                  : isMinimal
                    ? -0.5
                    : -0.72,
              0.025
            ]}
            fontSize={0.1}
            maxWidth={isLeftAligned ? width - 1.3 : width - 0.44}
            textAlign={anchorX}
            color={colors.mutedText}
            anchorX={anchorX}
          >
            {card.company || "Your Company"}
          </Text>

          <mesh
            position={[
              isLeftAligned ? contentX + 0.52 : 0,
              vertical ? -0.76 : isRound ? -0.78 : -0.95,
              0.015
            ]}
          >
            <boxGeometry args={[Math.min(1.05, width * 0.32), 0.016, 0.01]} />
            <meshBasicMaterial color={primary} />
          </mesh>
        </group>
      ) : (
        <group>
          <Text
            font={boldFontUrl}
            position={[0, titleY, 0.025]}
            fontSize={0.11}
            color={primary}
            anchorX="center"
            letterSpacing={0.05}
          >
            CONTACT DETAILS
          </Text>

          {fields
            .slice(0, vertical || isRound ? 4 : 6)
            .map(([label, value], index) => {
              const columns = vertical || isRound ? 1 : 2;
              const x =
                columns === 1
                  ? 0
                  : index % 2 === 0
                    ? -(width * 0.38)
                    : width * 0.05;
              const y =
                detailsY -
                Math.floor(index / columns) * (isRound ? 0.34 : 0.46);

              return (
                <group key={label} position={[x, y, 0.025]}>
                  <Text
                    font={boldFontUrl}
                    fontSize={0.072}
                    color={primary}
                    anchorX={columns === 1 ? "center" : "left"}
                  >
                    {label}
                  </Text>

                  <Text
                    font={fontUrl}
                    position={[0, -0.14, 0]}
                    fontSize={0.082}
                    color={colors.bodyText}
                    anchorX={columns === 1 ? "center" : "left"}
                    maxWidth={vertical || isRound ? 1.8 : width * 0.39}
                  >
                    {value || "Not added"}
                  </Text>
                </group>
              );
            })}
        </group>
      )}
    </group>
  );
}

function BusinessCard({
  card,
  colors,
  customization,
  autoRotate,
  flipped,
  onToggleFlip,
  scale,
  thickness
}) {
  const group = useRef();
  const dimensions = getCardDimensions(
    customization.orientation,
    customization.shape
  );
  const isRound =
    customization.shape === "Circle" || customization.shape === "Oval";

  const shapeRadius =
    customization.shape === "Rectangle"
      ? 0.015
      : customization.shape === "Custom"
        ? 0.32
        : 0.13;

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

    return settings[customization.finish] || settings.Glass;
  }, [customization.finish]);

  useFrame((state, delta) => {
    if (!group.current) return;

    const elapsed = state.clock.getElapsedTime();
    const targetY = flipped ? Math.PI : 0;

    if (
      (autoRotate || customization.environment === "Rotating") &&
      !flipped
    ) {
      group.current.rotation.y += delta * 0.3;
    } else {
      const difference = Math.atan2(
        Math.sin(targetY - group.current.rotation.y),
        Math.cos(targetY - group.current.rotation.y)
      );
      group.current.rotation.y += difference * Math.min(1, delta * 5);
    }

    if (customization.environment === "Flat 2D") {
      group.current.rotation.x +=
        (0 - group.current.rotation.x) * Math.min(1, delta * 5);
      group.current.rotation.z +=
        (0 - group.current.rotation.z) * Math.min(1, delta * 5);
    } else {
      group.current.rotation.x +=
        (-state.pointer.y * 0.1 - group.current.rotation.x) *
        Math.min(1, delta * 3);

      group.current.rotation.z +=
        (state.pointer.x * 0.035 - group.current.rotation.z) *
        Math.min(1, delta * 3);
    }

    let animScale = scale;
    let animX = 0;

    if (customization.animation === "Zoom") {
      animScale = scale * (1 + Math.sin(elapsed * 2.2) * 0.045);
    } else if (customization.animation === "Slide") {
      animX = Math.sin(elapsed * 1.6) * 0.18;
    } else if (customization.animation === "Fade") {
      animScale = scale * (0.985 + Math.sin(elapsed * 2) * 0.015);
    }

    group.current.scale.setScalar(animScale);
    group.current.position.x +=
      (animX - group.current.position.x) * Math.min(1, delta * 5);
  });

  const isFlat = customization.environment === "Flat 2D";
  const shouldFloat =
    !isFlat &&
    (customization.animation === "Floating" ||
      ["Floating", "Rotating", "Interactive 3D"].includes(
        customization.environment
      ) ||
      environmentConfig[customization.environment]?.decorated);

  const isTransparent =
    customization.theme === "Transparent" ||
    customization.theme === "Glassmorphism" ||
    materialSettings.opacity < 1;

  const finalOpacity =
    customization.theme === "Transparent"
      ? 0.72
      : customization.theme === "Glassmorphism"
        ? 0.86
        : materialSettings.opacity;

  const clearcoat =
    customization.finish === "Glossy" ||
    customization.finish === "Glass" ||
    customization.finish === "Holographic" ||
    customization.theme === "Gradient" ||
    customization.cardColor === "Gradient"
      ? 1
      : customization.finish === "Ceramic"
        ? 0.8
        : 0.35;

  const materialProps = {
    color: colors.secondary,
    metalness:
      customization.theme === "Glassmorphism"
        ? Math.max(0.45, materialSettings.metalness)
        : materialSettings.metalness,
    roughness:
      customization.theme === "Glassmorphism"
        ? Math.min(0.18, materialSettings.roughness)
        : materialSettings.roughness,
    transparent: isTransparent,
    opacity: finalOpacity,
    clearcoat,
    clearcoatRoughness: 0.15,
    envMapIntensity: 2
  };

  return (
    <Float
      speed={customization.animation === "None" || isFlat ? 0 : 1.2}
      rotationIntensity={shouldFloat ? 0.035 : 0}
      floatIntensity={shouldFloat ? 0.14 : 0}
    >
      <group
        ref={group}
        onDoubleClick={(event) => {
          event.stopPropagation();
          onToggleFlip?.();
        }}
      >
        {isRound ? (
          <mesh
            rotation={[Math.PI / 2, 0, 0]}
            scale={[dimensions[0] / 2, 1, dimensions[1] / 2]}
            castShadow
            receiveShadow
          >
            <cylinderGeometry args={[1, 1, thickness, 64]} />
            <meshPhysicalMaterial {...materialProps} />
          </mesh>
        ) : (
          <RoundedBox
            args={[dimensions[0], dimensions[1], thickness]}
            radius={shapeRadius}
            smoothness={8}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial {...materialProps} />
          </RoundedBox>
        )}

        <CardSide
          card={card}
          colors={colors}
          customization={customization}
          thickness={thickness}
        />

        <CardSide
          card={card}
          colors={colors}
          customization={customization}
          thickness={thickness}
          back
        />
      </group>
    </Float>
  );
}

function EnvironmentDecorations({ environment, config, cameraEnabled }) {
  const envKey = environment.toLowerCase();

  const particles = useMemo(
    () =>
      Array.from({ length: 65 }, (_, index) => ({
        position: [
          Math.sin(index * 1.7) * 6,
          Math.cos(index * 2.3) * 3.5,
          -2 - (index % 5)
        ],
        size: 0.015 + (index % 4) * 0.006
      })),
    [envKey]
  );

  const ringRef = useRef();

  useFrame((state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <group>
      {!cameraEnabled && (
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
      )}

      <group position={[0, -2.12, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.3, 2.36, 96]} />
          <meshBasicMaterial
            color={config.primary}
            transparent
            opacity={0.8}
          />
        </mesh>

        <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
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
        <mesh key={index} position={particle.position}>
          <sphereGeometry args={[particle.size, 8, 8]} />
          <meshBasicMaterial
            color={index % 2 === 0 ? config.primary : config.secondary}
            transparent
            opacity={0.65}
          />
        </mesh>
      ))}

      {envKey === "lobby" &&
        [-5, 5].map((x) => (
          <mesh key={x} position={[x, 0, -4]}>
            <boxGeometry args={[0.3, 5, 0.3]} />
            <meshStandardMaterial
              color="#b49b71"
              metalness={0.6}
              roughness={0.25}
            />
          </mesh>
        ))}

      {envKey === "warehouse" &&
        [-4, 4].map((x) => (
          <mesh key={x} position={[x, 1, -4]}>
            <boxGeometry args={[0.15, 5, 0.15]} />
            <meshStandardMaterial
              color="#59616b"
              metalness={0.8}
              roughness={0.4}
            />
          </mesh>
        ))}

      {envKey === "forest" &&
        [-5, -3, 3, 5].map((x) => (
          <group key={x} position={[x, -0.4, -4]}>
            <mesh position={[0, 1.2, 0]}>
              <coneGeometry args={[0.9, 2.5, 8]} />
              <meshStandardMaterial color="#174b32" roughness={0.9} />
            </mesh>

            <mesh position={[0, -0.4, 0]}>
              <cylinderGeometry args={[0.12, 0.18, 1.5, 8]} />
              <meshStandardMaterial color="#513a2a" />
            </mesh>
          </group>
        ))}

      {envKey === "city" &&
        [-5, -3.5, 3.5, 5].map((x, index) => (
          <group key={x} position={[x, -0.1, -5]}>
            <mesh position={[0, 1.3, 0]}>
              <boxGeometry
                args={[0.8, 2.5 + (index % 2) * 1.5, 0.8]}
              />
              <meshStandardMaterial
                color="#17243c"
                metalness={0.7}
                roughness={0.3}
              />
            </mesh>
          </group>
        ))}

      {envKey === "studio" && (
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

      {envKey === "night" && (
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

      {envKey === "sunset" && (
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
  colors,
  customization,
  autoRotate,
  flipped,
  onToggleFlip,
  scale,
  thickness,
  cameraEnabled,
  controlsRef
}) {
  const config =
    environmentConfig[customization.environment] ||
    environmentConfig.Studio;

  return (
    <>
      {!cameraEnabled && !config.decorated && (
        <color attach="background" args={[config.background]} />
      )}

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
        color={colors.glow || config.primary}
        distance={12}
        decay={2}
      />

      <pointLight
        position={[4, 3, -3]}
        intensity={2.2}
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
          key={customization.environment}
          preset={config.preset}
          resolution={512}
          background={false}
          environmentIntensity={1.8}
        />
      </Suspense>

      {config.decorated && (
        <EnvironmentDecorations
          environment={customization.environment}
          config={config}
          cameraEnabled={cameraEnabled}
        />
      )}

      <BusinessCard
        card={card}
        colors={colors}
        customization={customization}
        autoRotate={autoRotate}
        flipped={flipped}
        onToggleFlip={onToggleFlip}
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
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableRotate={customization.environment !== "Flat 2D"}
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

function getExportDimensions(orientation, shape) {
  let dims;
  switch (orientation) {
    case "Vertical":
    case "Portrait":
      dims = [700, 1100];
      break;
    case "Square":
      dims = [850, 850];
      break;
    case "Landscape":
    case "Horizontal":
    default:
      dims = [1200, 700];
      break;
  }

  if (shape === "Circle") {
    const side = Math.min(dims[0], dims[1]);
    return [side, side];
  }
  return dims;
}

function drawCardSide(ctx, card, colors, side, width, height, customization) {
  ctx.save();
  ctx.beginPath();

  if (customization.shape === "Circle" || customization.shape === "Oval") {
    ctx.ellipse(
      width / 2,
      height / 2,
      width / 2,
      height / 2,
      0,
      0,
      Math.PI * 2
    );
  } else {
    const radius =
      customization.shape === "Rectangle"
        ? 6
        : customization.shape === "Custom"
          ? 72
          : 34;
    ctx.roundRect(0, 0, width, height, radius);
  }
  ctx.clip();

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, colors.secondary);
  gradient.addColorStop(1, colors.lightSurface ? "#dbeafe" : "#071923");

  const fontFamily = getCanvasFontFamily(customization.fontStyle);
  const fontWeight = getCanvasFontWeight(customization.fontWeight);
  const isRound =
    customization.shape === "Circle" || customization.shape === "Oval";
  const isVertical = width < height;
  const isMinimal = customization.layout === "Minimal";

  const sizeMultiplier =
    customization.fontSize === "Extra Small"
      ? 0.78
      : customization.fontSize === "Small"
        ? 0.9
        : customization.fontSize === "Large"
          ? 1.15
          : customization.fontSize === "Extra Large"
            ? 1.28
            : 1;

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  if (!isRound && !isMinimal) {
    ctx.fillStyle = colors.primary;
    ctx.fillRect(0, 0, 18, height);
  }

  ctx.textBaseline = "middle";
  ctx.textAlign = "center";

  if (side === "front") {
    ctx.fillStyle = colors.primary;
    ctx.font = `700 ${Math.round(26 * sizeMultiplier)}px ${fontFamily}`;
    ctx.fillText("CARDVISTA", width / 2, height * 0.12);

    if (!isMinimal) {
      const avatarY = height * 0.31;
      const avatarR = Math.min(width, height) * 0.08;
      ctx.beginPath();
      ctx.arc(width / 2, avatarY, avatarR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = colors.secondary;
      ctx.font = `700 ${Math.round(avatarR * 0.8)}px ${fontFamily}`;
      ctx.fillText(
        (card.name || "C").trim().charAt(0).toUpperCase(),
        width / 2,
        avatarY + 2
      );
    }

    ctx.fillStyle = colors.bodyText;
    ctx.font = `${fontWeight} ${Math.round(38 * sizeMultiplier)}px ${fontFamily}`;
    ctx.fillText(
      card.name || "Your Name",
      width / 2,
      height * (isMinimal ? 0.42 : 0.49),
      width - 100
    );

    ctx.fillStyle = colors.primary;
    ctx.font = `${fontWeight} ${Math.round(23 * sizeMultiplier)}px ${fontFamily}`;
    ctx.fillText(
      card.designation || "Your Designation",
      width / 2,
      height * (isMinimal ? 0.52 : 0.58),
      width - 100
    );

    ctx.fillStyle = colors.mutedText;
    ctx.font = `${fontWeight} ${Math.round(20 * sizeMultiplier)}px ${fontFamily}`;
    ctx.fillText(
      card.company || "Your Company",
      width / 2,
      height * (isMinimal ? 0.61 : 0.66),
      width - 100
    );

    ctx.fillStyle = colors.primary;
    ctx.fillRect(width / 2 - 75, height * 0.76, 150, 4);
  } else {
    ctx.fillStyle = colors.primary;
    ctx.font = `700 ${Math.round(24 * sizeMultiplier)}px ${fontFamily}`;
    ctx.fillText("CONTACT DETAILS", width / 2, height * 0.12);

    const fields = [
      ["PHONE", card.phone],
      ["EMAIL", card.email],
      ["WEBSITE", card.website],
      ["LOCATION", card.location],
      ["LINKEDIN", card.linkedin],
      ["INSTAGRAM", card.instagram]
    ];

    const singleColumn = isVertical || isRound;
    const visibleFields = singleColumn ? fields.slice(0, 4) : fields;

    visibleFields.forEach(([label, value], index) => {
      const x = singleColumn
        ? width / 2
        : index % 2 === 0
          ? width * 0.1
          : width * 0.55;
      const y =
        height * 0.26 +
        Math.floor(index / (singleColumn ? 1 : 2)) *
          (singleColumn ? height * 0.16 : height * 0.2);

      ctx.textAlign = singleColumn ? "center" : "left";
      ctx.fillStyle = colors.primary;
      ctx.font = `700 ${Math.round(16 * sizeMultiplier)}px ${fontFamily}`;
      ctx.fillText(label, x, y);

      ctx.fillStyle = colors.bodyText;
      ctx.font = `${fontWeight} ${Math.round(17 * sizeMultiplier)}px ${fontFamily}`;
      ctx.fillText(
        value || "Not added",
        x,
        y + 30,
        singleColumn ? width * 0.75 : width * 0.38
      );
    });
  }

  ctx.restore();
}

function Arsimulation() {
  const navigate = useNavigate();

  const viewerRef = useRef(null);
  const videoRef = useRef(null);
  const cameraStreamRef = useRef(null);
  const controlsRef = useRef(null);

  const initialSharePayload = useMemo(() => getSharePayloadFromUrl(), []);

  const [cards, setCards] = useState([]);
  const [selectedCardId, setSelectedCardId] = useState("");
  const [sharedCard, setSharedCard] = useState(
    initialSharePayload?.card || null
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [customization, setCustomization] = useState(
    initialSharePayload?.customization || defaultCustomization
  );
  const [customCardColor, setCustomCardColor] = useState(
    initialSharePayload?.customCardColor || "#123c48"
  );
  const [customFontColor, setCustomFontColor] = useState(
    initialSharePayload?.customFontColor || "#57dce8"
  );
  const [customSentence, setCustomSentence] = useState("");
  const [thickness, setThickness] = useState(
    initialSharePayload?.thickness ?? 0.12
  );

  const [selectedSections, setSelectedSections] = useState([
    "name",
    "designation",
    "company"
  ]);

  const [autoRotate, setAutoRotate] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [scale, setScale] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);

  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [voices, setVoices] = useState([]);

  const selectedCard = useMemo(
    () => cards.find((item) => item.__cardId === selectedCardId) || null,
    [cards, selectedCardId]
  );

  const previewCard = sharedCard || selectedCard || demoCard;

  const colors = useMemo(
    () => getCardColors(customization, customCardColor, customFontColor),
    [customization, customCardColor, customFontColor]
  );

  const canvasCamera = useMemo(() => ({ position: [0, 0, 6.4], fov: 40 }), []);
  const canvasGl = useMemo(
    () => ({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    }),
    []
  );

  const updateCustomization = (key, value) => {
    setCustomization((previous) => ({
      ...previous,
      [key]: value
    }));

    if (key === "environment") {
      if (value === "Flat 2D") {
        setAutoRotate(false);
      } else if (value === "Rotating") {
        setAutoRotate(true);
      }
    }
  };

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

      setSelectedCardId((previousId) =>
        normalizedCards.some((item) => item.__cardId === previousId)
          ? previousId
          : normalizedCards[0]?.__cardId || ""
      );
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
    const syncVoices = () => {
      if ("speechSynthesis" in window) {
        setVoices(window.speechSynthesis.getVoices());
      }
    };

    syncVoices();
    window.speechSynthesis?.addEventListener?.("voiceschanged", syncVoices);

    return () => {
      window.speechSynthesis?.removeEventListener?.(
        "voiceschanged",
        syncVoices
      );
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const payload = getSharePayloadFromUrl();
      setSharedCard(payload?.card || null);
      if (payload?.customization) setCustomization(payload.customization);
      if (typeof payload?.thickness === "number")
        setThickness(payload.thickness);
      if (payload?.customCardColor) setCustomCardColor(payload.customCardColor);
      if (payload?.customFontColor) setCustomFontColor(payload.customFontColor);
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
    if (cameraEnabled && videoRef.current && cameraStreamRef.current) {
      videoRef.current.srcObject = cameraStreamRef.current;

      videoRef.current.play().catch(() => {
        setCameraError("Unable to play the camera preview.");
      });
    } else if (videoRef.current) {
      videoRef.current.srcObject = null;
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
      window.speechSynthesis?.cancel();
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

  const stopReadAloud = () => {
    window.speechSynthesis?.cancel();
    setAudioPlaying(false);
  };

  const resetView = () => {
    setScale(1);
    setFlipped(false);
    controlsRef.current?.reset();
  };

  const resetCustomization = () => {
    setCustomization(defaultCustomization);
    setCustomCardColor("#123c48");
    setCustomFontColor("#57dce8");
    setCustomSentence("");
    setThickness(0.12);
    setSelectedSections(["name", "designation", "company"]);
    setAutoRotate(true);
    resetView();
    stopReadAloud();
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

    const [cardWidth, cardHeight] = getExportDimensions(
      customization.orientation,
      customization.shape
    );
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
      colors,
      "front",
      cardWidth,
      cardHeight,
      customization
    );
    ctx.restore();

    ctx.save();
    ctx.translate(padding + cardWidth + gap, padding);
    drawCardSide(
      ctx,
      previewCard,
      colors,
      "back",
      cardWidth,
      cardHeight,
      customization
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

      const fullPayload = {
        card: shareData,
        customization,
        thickness,
        customCardColor,
        customFontColor
      };

      const encoded = encodeURIComponent(JSON.stringify(fullPayload));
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
      setNotice("Shareable card & style link copied to clipboard.");
      window.setTimeout(() => setNotice(""), 3500);
    } catch {
      setError("Unable to create or copy the shareable link.");
    }
  };

  const getSpeechText = () => {
    const profile = [
      ["name", previewCard.name],
      ["designation", previewCard.designation],
      ["company", previewCard.company]
    ];

    const contacts = [
      ["phone", previewCard.phone],
      ["email", previewCard.email],
      ["website", previewCard.website],
      ["location", previewCard.location],
      ["linkedin", previewCard.linkedin],
      ["instagram", previewCard.instagram]
    ];

    const readMode = customization.readAloud;
    let parts = [];

    if (readMode === "Entire Card") {
      parts = [...profile, ...contacts];
    } else if (readMode === "Profile Details") {
      parts = profile;
    } else if (readMode === "Contact Details") {
      parts = contacts;
    } else if (readMode === "Selected Sections") {
      parts = [...profile, ...contacts].filter(([key]) =>
        selectedSections.includes(key)
      );
    }

    const cardText = parts
      .filter(([, value]) => value)
      .map(([key, value]) => `${key}: ${value}`)
      .join(". ");

    const sentenceMode = customization.customReadAloud;
    let sentence = "";

    if (sentenceMode === "Welcome Message") {
      sentence = `Welcome. ${previewCard.name || "Welcome to our digital business card"}.`;
    } else if (sentenceMode === "Business Introduction") {
      sentence = `${previewCard.name || ""}. ${previewCard.designation || ""} at ${previewCard.company || ""}.`;
    } else if (sentenceMode === "Promotional Message") {
      sentence = `Connect with ${previewCard.company || previewCard.name || "us"} today.`;
    } else if (sentenceMode === "Custom Text") {
      sentence = customSentence;
    }

    return [cardText, sentence].filter(Boolean).join(". ");
  };

  const playReadAloud = () => {
    if (!("speechSynthesis" in window)) {
      setError("Speech playback is not supported by this browser.");
      return;
    }

    if (
      customization.readAloud === "Disabled" &&
      customization.customReadAloud === "Disabled"
    ) {
      setError(
        "Enable a Card Read Aloud or Custom Sentence Read Aloud option first."
      );
      return;
    }

    const text = getSpeechText().trim();

    if (!text) {
      setError(
        "There is no text available to read. Add card details or custom text."
      );
      return;
    }

    setError("");
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const availableVoices =
      voices.length > 0 ? voices : window.speechSynthesis.getVoices();
    const type = customization.voiceType;

    const preferredVoice = availableVoices.find((voice) => {
      const name = voice.name.toLowerCase();

      if (type === "Male") {
        return /male|david|mark|daniel|alex|guy/.test(name);
      }

      if (type === "Female") {
        return /female|zira|samantha|karen|susan|victoria/.test(name);
      }

      if (type === "Child-like") {
        return /child|junior|kid/.test(name);
      }

      if (type === "Professional") {
        return /google|microsoft|natural|premium/.test(name);
      }

      return false;
    });

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.rate =
      type === "Child-like" ? 1.08 : type === "Professional" ? 0.92 : 1;

    utterance.pitch =
      type === "Male"
        ? 0.82
        : type === "Female"
          ? 1.12
          : type === "Child-like"
            ? 1.35
            : 1;

    utterance.onend = () => setAudioPlaying(false);
    utterance.onerror = () => setAudioPlaying(false);

    setAudioPlaying(true);
    window.speechSynthesis.speak(utterance);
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

  const renderSelect = (key, extraClass = "") => (
    <div className={`ar-setting-group ${extraClass}`.trim()} key={key}>
      <label htmlFor={`ar-${key}`}>{optionLabels[key]}</label>

      <select
        id={`ar-${key}`}
        className="ar-select"
        value={customization[key]}
        onChange={(event) => updateCustomization(key, event.target.value)}
      >
        {customizationOptions[key].map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  const environmentClass = customization.environment
    .toLowerCase()
    .replace(/\s+/g, "-");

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

        <div className="ar-workspace ar-workspace-balanced">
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
                className={`ar-viewer ar-background-${customization.background.toLowerCase()} ar-environment-${environmentClass}`}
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
                    camera={canvasCamera}
                    dpr={[1, 1.5]}
                    gl={canvasGl}
                  >
                    <Suspense fallback={null}>
                      <Scene
                        card={previewCard}
                        colors={colors}
                        customization={customization}
                        autoRotate={autoRotate}
                        flipped={flipped}
                        onToggleFlip={() => setFlipped((value) => !value)}
                        scale={scale}
                        thickness={thickness}
                        cameraEnabled={cameraEnabled}
                        controlsRef={controlsRef}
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
                  <span>
                    {flipped ? "BACK SIDE" : "FRONT SIDE"} (DOUBLE-CLICK TO FLIP)
                  </span>
                  <span>
                    {customization.theme.toUpperCase()} /{" "}
                    {customization.finish.toUpperCase()}
                  </span>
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
                        if (!item.href) event.preventDefault();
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

                <button type="button" onClick={resetView}>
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

              <div className="ar-customization-grid">
                <div className="ar-customization-section">
                  <h3>1. Template Customization</h3>

                  <div className="ar-settings-grid ar-settings-grid-three">
                    {[
                      "layout",
                      "orientation",
                      "shape",
                      "theme",
                      "finish",
                      "animation",
                      "environment",
                      "background"
                    ].map((key) => renderSelect(key))}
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
                      onChange={(event) =>
                        setThickness(Number(event.target.value))
                      }
                    />

                    <div className="ar-slider-labels">
                      <span>Thin</span>
                      <span>Premium</span>
                      <span>Thick</span>
                    </div>
                  </div>
                </div>

                <div className="ar-customization-section">
                  <h3>2. Color & Font Customization</h3>

                  <div className="ar-settings-grid ar-settings-grid-three">
                    {[
                      "cardColor",
                      "fontColor",
                      "fontStyle",
                      "fontWeight",
                      "fontSize"
                    ].map((key) => renderSelect(key))}
                  </div>

                  {customization.cardColor === "Custom" && (
                    <div className="ar-setting-group ar-color-picker-row">
                      <label htmlFor="ar-custom-card-color">
                        Custom Card Color
                      </label>

                      <div className="ar-color-picker-controls">
                        <span className="ar-color-hex">
                          {customCardColor.toUpperCase()}
                        </span>
                        <input
                          id="ar-custom-card-color"
                          type="color"
                          value={customCardColor}
                          onChange={(event) =>
                            setCustomCardColor(event.target.value)
                          }
                        />
                      </div>
                    </div>
                  )}

                  {customization.fontColor === "Custom" && (
                    <div className="ar-setting-group ar-color-picker-row">
                      <label htmlFor="ar-custom-font-color">
                        Custom Font Color
                      </label>

                      <div className="ar-color-picker-controls">
                        <span className="ar-color-hex">
                          {customFontColor.toUpperCase()}
                        </span>
                        <input
                          id="ar-custom-font-color"
                          type="color"
                          value={customFontColor}
                          onChange={(event) =>
                            setCustomFontColor(event.target.value)
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="ar-customization-section">
                  <h3>3. Audio Customization</h3>

                  <div className="ar-settings-grid ar-settings-grid-three">
                    {["voiceType", "readAloud", "customReadAloud"].map((key) =>
                      renderSelect(key)
                    )}
                  </div>

                  {customization.readAloud === "Selected Sections" && (
                    <div className="ar-audio-sections">
                      <span className="ar-audio-label">
                        Choose sections to read
                      </span>

                      {[
                        ["name", "Name"],
                        ["designation", "Designation"],
                        ["company", "Company"],
                        ["phone", "Phone"],
                        ["email", "Email"],
                        ["website", "Website"],
                        ["location", "Location"],
                        ["linkedin", "LinkedIn"],
                        ["instagram", "Instagram"]
                      ].map(([value, label]) => (
                        <label key={value} className="ar-audio-checkbox">
                          <input
                            type="checkbox"
                            checked={selectedSections.includes(value)}
                            onChange={(event) =>
                              setSelectedSections((previous) =>
                                event.target.checked
                                  ? [...previous, value]
                                  : previous.filter((item) => item !== value)
                              )
                            }
                          />
                          {label}
                        </label>
                      ))}
                    </div>
                  )}

                  {customization.customReadAloud === "Custom Text" && (
                    <div className="ar-setting-group ar-setting-full">
                      <label htmlFor="ar-custom-sentence">
                        Custom Text to Read Aloud
                      </label>

                      <textarea
                        id="ar-custom-sentence"
                        className="ar-select ar-custom-audio-text"
                        rows={3}
                        placeholder="Enter the sentence you want the card to read..."
                        value={customSentence}
                        onChange={(event) =>
                          setCustomSentence(event.target.value)
                        }
                      />
                    </div>
                  )}

                  <div className="ar-audio-actions">
                    <button
                      type="button"
                      onClick={playReadAloud}
                      disabled={audioPlaying}
                    >
                      <FaVolumeUp />
                      Play Audio Preview
                    </button>

                    <button
                      type="button"
                      onClick={stopReadAloud}
                      disabled={!audioPlaying}
                    >
                      <FaStop />
                      Stop Audio
                    </button>
                  </div>

                  <p className="ar-muted-text">
                    Voice playback uses speech voices available in your browser
                    and device.
                  </p>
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