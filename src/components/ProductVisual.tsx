import React from "react";
import {
  BedDouble,
  Moon,
  Sunrise,
  VolumeX,
  ThermometerSnowflake,
  Layers,
  Sparkles,
  Wind,
  EyeOff,
  Radio,
} from "lucide-react";

interface ProductVisualProps {
  visualKey: string;
  brand: string;
  categorySlug: string;
  compact?: boolean;
}

export default function ProductVisual({
  visualKey,
  brand,
  categorySlug,
  compact = false,
}: ProductVisualProps) {
  const isLavender =
    categorySlug === "oreillers-ergonomiques" ||
    categorySlug === "reveils-simulateurs-aube" ||
    categorySlug === "confort-thermique";

  const bgGradient = isLavender
    ? "from-[#efedf6] via-[#f8f7f2] to-[#e6e2f2]"
    : "from-[#eef3ef] via-[#f8f7f2] to-[#dfeae2]";

  const badgeBg = isLavender
    ? "bg-[#6d688a]/12 text-[#544f70] border-[#d5d0e6]"
    : "bg-[#2f5d50]/10 text-[#22463c] border-[#c4d6cb]";

  const iconColor = isLavender ? "text-[#544f70]" : "text-[#2f5d50]";

  const renderIcon = () => {
    const cls = compact ? "w-10 h-10" : "w-16 h-16";
    switch (visualKey) {
      case "mattress-hybrid":
      case "mattress-latex":
        return <BedDouble className={`${cls} ${iconColor}`} strokeWidth={1.5} />;
      case "pillow-wave":
      case "pillow-perforated":
        return <Moon className={`${cls} ${iconColor}`} strokeWidth={1.5} />;
      case "blanket-bamboo":
      case "blanket-cotton":
        return <Layers className={`${cls} ${iconColor}`} strokeWidth={1.5} />;
      case "alarm-philips":
      case "alarm-beurer":
        return <Sunrise className={`${cls} ${iconColor}`} strokeWidth={1.5} />;
      case "earplugs-loop":
        return <VolumeX className={`${cls} ${iconColor}`} strokeWidth={1.5} />;
      case "mask-3d":
        return <EyeOff className={`${cls} ${iconColor}`} strokeWidth={1.5} />;
      case "sound-machine":
        return <Radio className={`${cls} ${iconColor}`} strokeWidth={1.5} />;
      case "duvet-temperate":
        return <Wind className={`${cls} ${iconColor}`} strokeWidth={1.5} />;
      case "topper-gel":
        return <ThermometerSnowflake className={`${cls} ${iconColor}`} strokeWidth={1.5} />;
      default:
        return <Sparkles className={`${cls} ${iconColor}`} strokeWidth={1.5} />;
    }
  };

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${bgGradient} flex flex-col items-center justify-center overflow-hidden select-none`}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, rgba(47,93,80,0.12) 0, transparent 45%), radial-gradient(circle at 80% 75%, rgba(109,104,138,0.14) 0, transparent 45%)",
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-3 px-4 text-center">
        <div
          className={`${
            compact ? "w-18 h-18 rounded-2xl" : "w-28 h-28 rounded-3xl"
          } bg-white/90 border border-[#dfe2d8] shadow-sm flex items-center justify-center`}
        >
          {renderIcon()}
        </div>
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${badgeBg}`}
        >
          {brand}
        </span>
      </div>
    </div>
  );
}
