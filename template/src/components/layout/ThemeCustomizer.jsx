import {
  Monitor,
  Moon,
  RotateCcw,
  Sun,
  PanelLeft,
  PanelRight,
  Maximize2,
  Minimize2,
  Type,
} from "lucide-react";
import { ACCENTS, useTheme } from "../../context/ThemeContext";
import Drawer from "../ui/Drawer";
import Button from "../ui/Button";
import { cx } from "../../utils/cx";
import { showToast } from "../../utils/toast";

export default function ThemeCustomizer({ open, onClose }) {
  const {
    settings,
    updateSettings,
    resetTheme,
    resolvedTheme,
  } = useTheme();

  return (
    <Drawer open={open} onClose={onClose} title="Theme customizer" width={400}>
      <div className="customizer-preview">
        <strong>Make NEXORA yours</strong>
        <p>Personalise the theme, density and accent. Preferences are saved locally.</p>
      </div>

      <div className="customizer-section">
        <div className="customizer-title">
          Appearance <span>Light, dark or system</span>
        </div>
        <div className="segmented">
          <button
            type="button"
            className={cx(settings.mode === "light" && "active")}
            onClick={() => updateSettings({ mode: "light" })}
          >
            <Sun size={13} /> Light
          </button>
          <button
            type="button"
            className={cx(settings.mode === "dark" && "active")}
            onClick={() => updateSettings({ mode: "dark" })}
          >
            <Moon size={13} /> Dark
          </button>
          <button
            type="button"
            className={cx(settings.mode === "system" && "active")}
            onClick={() => updateSettings({ mode: "system" })}
          >
            <Monitor size={13} /> System
          </button>
        </div>
        <p className="hint mt-8">
          Currently rendering the <strong>{resolvedTheme}</strong> palette.
        </p>
      </div>

      <div className="customizer-section">
        <div className="customizer-title">
          Accent colour <span>{settings.primary}</span>
        </div>
        <div className="swatches">
          {ACCENTS.map((accent) => (
            <button
              key={accent.value}
              type="button"
              className={cx(
                "swatch",
                settings.primary === accent.value && "active",
              )}
              style={{ background: accent.value }}
              onClick={() => updateSettings({ primary: accent.value })}
              title={accent.name}
              aria-label={`Use ${accent.name} accent`}
            />
          ))}
        </div>
      </div>

      <div className="customizer-section">
        <div className="customizer-title">
          Navigation <span>Sidebar</span>
        </div>
        <div className="customizer-row">
          <span>Collapsed sidebar</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={settings.sidebarCollapsed}
              onChange={(event) =>
                updateSettings({ sidebarCollapsed: event.target.checked })
              }
              aria-label="Collapse sidebar"
            />
            <span className="switch-track" />
          </label>
        </div>
        <div className="customizer-row">
          <span>Position</span>
          <div className="segmented two" style={{ width: 170 }}>
            <button
              type="button"
              className={cx(settings.sidebarPosition === "left" && "active")}
              onClick={() => updateSettings({ sidebarPosition: "left" })}
            >
              <PanelLeft size={13} /> Left
            </button>
            <button
              type="button"
              className={cx(settings.sidebarPosition === "right" && "active")}
              onClick={() => updateSettings({ sidebarPosition: "right" })}
            >
              <PanelRight size={13} /> Right
            </button>
          </div>
        </div>
      </div>

      <div className="customizer-section">
        <div className="customizer-title">
          Layout <span>Container width</span>
        </div>
        <div className="segmented two">
          <button
            type="button"
            className={cx(settings.width === "fluid" && "active")}
            onClick={() => updateSettings({ width: "fluid" })}
          >
            <Maximize2 size={13} /> Fluid
          </button>
          <button
            type="button"
            className={cx(settings.width === "boxed" && "active")}
            onClick={() => updateSettings({ width: "boxed" })}
          >
            <Minimize2 size={13} /> Boxed
          </button>
        </div>
      </div>

      <div className="customizer-section">
        <div className="customizer-title">
          Typography <span>Base scale</span>
        </div>
        <div className="segmented">
          <button
            type="button"
            className={cx(settings.fontSize === "small" && "active")}
            onClick={() => updateSettings({ fontSize: "small" })}
          >
            <Type size={12} /> Small
          </button>
          <button
            type="button"
            className={cx(settings.fontSize === "medium" && "active")}
            onClick={() => updateSettings({ fontSize: "medium" })}
          >
            <Type size={14} /> Default
          </button>
          <button
            type="button"
            className={cx(settings.fontSize === "large" && "active")}
            onClick={() => updateSettings({ fontSize: "large" })}
          >
            <Type size={16} /> Large
          </button>
        </div>
      </div>

      <div className="customizer-section">
        <Button
          variant="outline"
          icon={RotateCcw}
          className="w-full"
          onClick={() => {
            resetTheme();
            showToast.success("Theme reset", {
              description: "Default appearance and layout restored.",
            });
          }}
        >
          Reset theme settings
        </Button>
      </div>
    </Drawer>
  );
}
