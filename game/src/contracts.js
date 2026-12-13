// Harbor contracts: 12 standing orders from the port folk, 3 rolled fresh each day.
// A contract pays coins the moment its target is met; the Market Stall upgrade
// raises every payout by 20% per level. Progress is read off each landed catch.
import { SPECIES, SPOTS } from "./data.js";

const speciesName = (id) => SPECIES.find((sp) => sp.id === id).name;

// kind: species | rarity | glow | spot | heavy | totalKg | streak | perfect
export const CONTRACT_POOL = [
  { id: "koi-order", giver: "Mara the Lampkeeper", kind: "species", species: "koi", target: 2, reward: 240, label: () => `2× ${speciesName("koi")} for the festival` },
  { id: "snapper-order", giver: "Old Fen, root-cutter", kind: "species", species: "snapper", target: 3, reward: 260, label: () => `3× ${speciesName("snapper")} from the roots` },
  { id: "grouper-order", giver: "Bell-keeper Ivo", kind: "species", species: "grouper", target: 1, reward: 420, label: () => `1× ${speciesName("grouper")} off the reef` },
  { id: "rare-order", giver: "The gilded inn", kind: "rarity", minRarity: 2, target: 3, reward: 300, label: () => "3 Rare-or-better fish" },
  { id: "epic-order", giver: "Captain Sella", kind: "rarity", minRarity: 3, target: 1, reward: 380, label: () => "1 Epic-or-better trophy" },
  { id: "glow-order", giver: "Mara the Lampkeeper", kind: "glow", target: 3, reward: 360, label: () => "3 glow-pattern fish" },
  { id: "reef-order", giver: "Bell-keeper Ivo", kind: "spot", spot: 6, target: 3, reward: 340, label: () => `3 catches at ${SPOTS[6].name}` },
  { id: "mangrove-order", giver: "Old Fen, root-cutter", kind: "spot", spot: 5, target: 2, reward: 220, label: () => `2 catches in ${SPOTS[5].name}` },
  { id: "heavy-order", giver: "The harbor scales", kind: "heavy", target: 8, reward: 350, label: () => "1 fish over 8 kg" },
  { id: "haul-order", giver: "The gilded inn", kind: "totalKg", target: 15, reward: 320, label: () => "15 kg of fish in one day" },
  { id: "streak-order", giver: "Captain Sella", kind: "streak", target: 5, reward: 280, label: () => "Reach a ×5 streak" },
  { id: "perfect-order", giver: "The harbor scales", kind: "perfect", target: 3, reward: 300, label: () => "3 PERFECT hooks" },
];

export function rollContracts(s) {
  const pool = [...CONTRACT_POOL];
  const dayScale = 1 + Math.min(0.6, (s.day - 1) * 0.12);
  s.contracts = [];
  for (let i = 0; i < 3; i++) {
    const def = pool.splice(Math.floor(s.rng() * pool.length), 1)[0];
    s.contracts.push({
      id: def.id, giver: def.giver, kind: def.kind, species: def.species,
      minRarity: def.minRarity, spot: def.spot, label: def.label(),
      target: def.target, progress: 0, reward: Math.round(def.reward * dayScale), done: false,
    });
  }
  return s.contracts;
}

export function contractPayout(s, contract) {
  const marketLevel = (s.upgrades && s.upgrades.market) || 0;
  return Math.round(contract.reward * (1 + marketLevel * 0.2));
}

// Feed one landed catch in; returns the contracts this catch completed (already paid).
export function updateContracts(s, entry) {
  const completed = [];
  for (const contract of s.contracts || []) {
    if (contract.done) continue;
    if (contract.kind === "species" && entry.sp.id === contract.species) contract.progress++;
    else if (contract.kind === "rarity" && entry.sp.rarity >= contract.minRarity) contract.progress++;
    else if (contract.kind === "glow" && entry.sp.pattern === "glow") contract.progress++;
    else if (contract.kind === "spot" && entry.spotIdx === contract.spot) contract.progress++;
    else if (contract.kind === "heavy") contract.progress = Math.max(contract.progress, Math.floor(entry.kg));
    else if (contract.kind === "totalKg") contract.progress = Math.floor((contract.progressKg = (contract.progressKg || 0) + entry.kg));
    else if (contract.kind === "streak") contract.progress = Math.max(contract.progress, s.streak);
    else if (contract.kind === "perfect") contract.progress = s.perfects;
    if (contract.progress >= contract.target) {
      contract.done = true;
      contract.paid = contractPayout(s, contract);
      s.coins += contract.paid;
      completed.push(contract);
    }
  }
  return completed;
}
