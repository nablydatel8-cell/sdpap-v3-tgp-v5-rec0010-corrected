# Corrections and provenance

This repository keeps the original project unchanged under `README.original.md` and `package.original.json`, while `README.md` and `package.json` contain the reviewed copy.

## 1. CNTFETs were presented as a standard commercial CMOS integration

**Original text:** The Line A section says existing TSMC, Intel, or Samsung nanolithography lines can implement the proposed stack and places CNTFETs in the BEOL flow.

**Problem:** CNTFET integration is not a standard CNTFET process in normal commercial CMOS or BEOL manufacturing. It requires a separately qualified and characterized fabrication flow. HfO2 and TiO2 materials can participate in integrated CMOS processes, but a specific TiN/HfO2/TiO2/Ti/TiN stack is not evidence that a foundry supports it.

**Likely origin:** The original text combines three plausible but distinct ideas—commercial CMOS, BEOL-compatible oxide materials, and experimental CNTFET research—into one supposedly immediate implementation.

**Correction:** The corrected README defines a conventional CMOS/RRAM direction and identifies CNTFETs as a separate experimental track. It does not claim that any named foundry supports the proposal.

## 2. Foucault currents were presented as an on-chip gate-charge stabilization mechanism

**Original text:** High-frequency switching was claimed to induce Foucault currents in silicon, and grounding routing was said to trap drift charge at a third-state gate.

**Problem:** Eddy (Foucault) currents are currents induced in conductive bodies by changing magnetic flux. CMOS state stability is instead affected by capacitive crosstalk, inductive coupling, substrate noise, leakage, device variability, and charge trapping. Ground and shielding routing reduce coupling, but it does not collect eddy-current charge and place it on a gate to implement a stable memory state.

**Likely origin:** The text appears to combine the familiar term `eddy current`, electromagnetic proximity loss, and on-chip substrate coupling without preserving the physical domain or mechanism in which each phenomenon occurs.

**Correction:** The reviewed text uses capacitive/inductive crosstalk and substrate coupling for the actual on-chip effects and explicitly notes that RRAM retention is determined by device and oxide behavior rather than gate capture of drift charge.

## 3. RRAM values were presented as confirmed implementation data

**Original text:** Exact resistance levels, read currents, switching voltage, retention, and energy reduction are given as achieved properties.

**Problem:** The resistance/current pairs are mutually just Ohm-law combinations and do not demonstrate a stable, repeatable multilevel RRAM cell. `0.00 mA` external retention current, `0.52 V`, `38.6%` power reduction, and similar values require process-specific measurements covering variation, endurance, drift, read disturb, retention, and yield.

**Likely origin:** The document mixes an idealized resistance model with unsupported performance extrapolation.

**Correction:** These values remain as illustrative targets only. The corrected README requires experimental confirmation before any performance claim is accepted.

## 4. Rare-earth and CNTFET claims are not standard process specifications

**Original text:** The spintronic section gives 85–120 GHz operation, 0.05 V switching, and thermal-neutralization claims for a rare-earth stack.

**Problem:** The listed materials and operating claims do not establish a fabricated device or a validated process. The claims also imply integration and thermal behavior that are not supported by a demonstrated device.

**Likely origin:** Experimental research themes and performance targets were presented as if they were established process features.

**Correction:** CNTFET and rare-earth/spintronic technologies are separated into an experimental research track, with no integration or performance claims.

## 5. Prior-art language is not technical verification

**Original text:** The original manifest declares that particular patents are invalid based on the publication text and fingerprint.

**Problem:** A project description is not an engineering result or a legal determination of prior art. Patent validity and freedom to operate require legal analysis and evidence.

**Correction:** The corrected README removes the unsupported invalidation statement and leaves legal review outside the repository's technical claims.

## 6. Power-converter figures were mixed with speculative device physics

**Original text:** A 50 kHz resonant power-converter loss budget and checkpoints appeared adjacent to CNTFET and rare-earth/spintronic device claims, with no clear boundary between the systems.

**Problem:** A low-frequency power-converter model does not verify a 85–120 GHz memory or spintronic device, and a power budget does not establish a semiconductor switching mechanism. The listed arithmetic can sum correctly while the model, term definitions, and measurements remain unverified.

**Correction:** The README labels Sections 3–4 as source-reported 50 kHz power-electronics data and explicitly separates them from candidate CMOS/RRAM and experimental device research. It calls the sum an arithmetic check only and records the source figures as unverified, not as reproduced measurements.

## 7. Formula notation and thermal calibration were ambiguous

**Original text:** Loss terms used inconsistent names, switching-device commutation was called “keys,” and a thermal calibration expression omitted units and did not clearly define the measured path.

**Correction:** The README uses consistent Latin-letter variable names and SI units, identifies driver and switching-device commutation, copper skin/proximity effects, and dielectric loss tangent $\tan\delta$. It states $R_{\mathrm{th}} = \Delta T/P_{\mathrm{heat}}$ in K/W and $P_{\mathrm{heat}} = \Delta T/R_{\mathrm{th}}$, and notes that these equations do not by themselves distinguish radiation from convection or conduction.
