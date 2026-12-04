/**
 * Build corrected payload for ALU-QT-000881112 from sheet photo.
 * Run: node scripts/fix-quotation-payload.mjs > /tmp/fixed-payload.json
 */
import fs from "node:fs";

const PROJECT_ID = "proj_808fed6e6be6";
const QUOTATION_NO = "ALU-QT-000881112";

function rid(prefix) {
  const h = () => Math.floor(Math.random() * 0xffff).toString(16).padStart(4, "0");
  return `${prefix}_${h()}${h()}${h()}`;
}

const now = new Date().toISOString();

/** Aluminous 2-track sliding — glass only (no mesh), matches ERP defaults */
const w1 = {
  id: rid("win"),
  label: "2 Track Sliding Door",
  panels: 2,
  tracks: 2,
  hasMesh: false,
  widthMm: 2880,
  heightMm: 3001,
  quantity: 1,
  colourId: "eva-white",
  colourHex: "#FFFFFF",
  colourName: "WHITE",
  glassName: "10 MM TOUGHENED",
  hasExhaust: false,
  windowCode: "W1",
  windowLocation: "Bathroom",
  hasFixPanel: true,
  meshFromTop: false,
  frameDepthMm: 60,
  frameWidthMm: 50,
  designVariant: {
    id: "design_5cfd751ef656b6fe462fa4aeea137bc3",
    name: "2 Track Sliding Door",
    category: "SLIDING",
    isActive: true,
    supportsAc: false,
    openingType: "SLIDING",
    supportsFix: true,
    supportsMesh: true,
    defaultPanels: 2,
    defaultTracks: 2,
    supportsExhaust: true,
  },
  glassVariantId: "grl_10mm_toughened",
  hasAcProvision: false,
  meshHeightMode: "half",
  meshPanelIndex: 0,
  profileBrandId: "brand_aluminous",
  profileMaterial: "aluminium",
  profileSeriesId: "aluminous_sliding",
  fanlightHeightMm: 305,
  glassCostPerSqFt: 155,
  frameSideAddons: [
    {
      id: rid("fsa"),
      side: "left",
      widthMm: 720,
      heightMm: 3001,
      presetId: "fix_f1",
      addonType: "fix",
      spanAlign: "start",
      presetName: "Fix F1",
      stackIndex: 0,
      fixCasementSeriesId: "aluminous_casement_50",
    },
  ],
  panelAnnotations: {
    "panel-0": {
      panelId: "panel-0",
      sashType: "sliding",
      sashLabel: "S1",
      handleType: "standard",
      glassNumber: 1,
      handleHardwareId: "hw_sld_popup",
      openingDirection: "outward",
      rollerHardwareId: "rl_double_groove",
    },
    "panel-1": {
      panelId: "panel-1",
      sashType: "sliding",
      sashLabel: "S2",
      handleType: "standard",
      glassNumber: 2,
      handleHardwareId: "hw_sld_popup",
      openingDirection: "outward",
      rollerHardwareId: "rl_double_groove",
    },
  },
  placedComponents: [],
  thumbnailDataUrl: null,
  defaultHandleType: "standard",
  defaultHandleHardwareId: "hw_sld_popup",
  defaultRollerHardwareId: "rl_double_groove",
  panelInterlockTypes: ["hurricane", "slim"],
  pricingConfig: {
    gstPct: 18,
    extraCost: 0,
    lineRates: {},
    profitPct: 12,
    discountPct: 0,
    profileWastagePct: 5,
    aluminiumCostPerKg: 540,
    fabricationPerSqFt: 35,
    installationPerSqFt: 35,
  },
  savedAt: now,
};

const payload = {
  id: PROJECT_ID,
  leadId: null,
  quotationNo: QUOTATION_NO,
  siteAddress: "Measurement sheet import",
  customerName: "",
  customerPhone: "",
  status: "active",
  windows: [w1],
  createdAt: "2026-12-04T12:48:29.969Z",
  updatedAt: now,
  editedAt: now,
};

process.stdout.write(JSON.stringify(payload));