import {
  CreditCard,
  ScanLine,
  Camera,
  Upload,
  Layers,
  Image,
  Sparkles,
  Box,
  Scan,
  GalleryVertical,
  WandSparkles,
  PanelsTopLeft,
  CreditCard as Card,
  FileImage,
  Aperture,
  Component,
  LayoutGrid,
  Cuboid,
} from "lucide-react";

const floatingItems = [
  { Icon: CreditCard, className: "float-one" },
  { Icon: ScanLine, className: "float-two" },
  { Icon: Camera, className: "float-three" },
  { Icon: Upload, className: "float-four" },
  { Icon: Layers, className: "float-five" },
  { Icon: Image, className: "float-six" },
  { Icon: Sparkles, className: "float-seven" },
  { Icon: Box, className: "float-eight" },
  { Icon: Scan, className: "float-nine" },
  { Icon: GalleryVertical, className: "float-ten" },
  { Icon: WandSparkles, className: "float-eleven" },
  { Icon: PanelsTopLeft, className: "float-twelve" },
  { Icon: Card, className: "float-thirteen" },
  { Icon: FileImage, className: "float-fourteen" },
  { Icon: Aperture, className: "float-fifteen" },
  { Icon: Component, className: "float-sixteen" },
  { Icon: LayoutGrid, className: "float-seventeen" },
  { Icon: Cuboid, className: "float-eighteen" },
];

function FloatingIcons() {
  return (
    <div className="floating-icons-layer" aria-hidden="true">
      {floatingItems.map(({ Icon, className }) => (
        <div className={`floating-icon ${className}`} key={className}>
          <Icon strokeWidth={1.5} />
        </div>
      ))}
    </div>
  );
}

export default FloatingIcons;