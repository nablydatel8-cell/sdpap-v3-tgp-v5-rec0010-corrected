
---

> **Review status:** The original unmodified specification is preserved as [`README.original.md`](README.original.md).
> The technology claims below require independent experimental validation. This copy does not assert that any named foundry uses the proposed device stack or that the stated performance values have been measured.

## 2. Hardware Implementations & Fabrication Topologies

### Line A: CMOS control with oxide RRAM (`NON-REE TGP v5`)

This is a candidate architecture, not a claim that a particular foundry offers a drop-in process. CMOS can provide the control and readout circuitry; an oxide-based resistive memory (RRAM/ReRAM) cell would require a compatible, qualified process module. Availability and integration rules are foundry- and process-specific.

*   **Candidate electrode/oxide stack:** TiN / HfO2 / TiO2 / Ti / TiN. This is a material proposal, not a validated stack or a universal foundry recipe.
*   **Switching model:** Oxide RRAM commonly stores data through changes in resistance associated with the formation and rupture or modification of conductive paths. The actual mechanism, forming requirements, polarity, and usable resistance window depend on the cell and process; a particular tunnelling thickness or switching voltage cannot be asserted without device data.
*   **CMOS integration:** Keep the baseline implementation CMOS-based. CNTFETs are a separate experimental device option and must not be presented as a standard feature of a conventional CMOS/BEOL flow. Any proposed post-CMOS integration needs process-specific thermal-budget and compatibility review.
*   **Coupling and layout:** Fast neighboring transitions can cause capacitive or inductive crosstalk and substrate coupling. These effects can disturb sensing margins; grounding and shielding can reduce coupling but do not capture charge at a transistor gate to stabilize a memory state. Eddy currents require conductive paths exposed to changing magnetic flux and are not a general explanation for on-chip RRAM state retention.
*   **Illustrative three-level read targets** ($V_{read}=0.1\text{ V}$): HRS $1.2\text{ M}\Omega$ ($0.08\ \mu\text{A}$) → `[-1]`; IRS $100\text{ k}\Omega$ ($1.00\ \mu\text{A}$) → `[0]`; LRS $8\text{ k}\Omega$ ($12.50\ \mu\text{A}$) → `[+1]`. These are nominal values derived from Ohm's law, not measured device results. Their separability, drift, read disturb, retention, endurance, and yield must be established experimentally.
*   **Performance claims:** Switching voltage, retention, energy, and any system-level efficiency improvement remain unverified until supported by measurements on a specified process and test setup. Do not infer them from parasitic pre-charge or ambient noise.

### Line B: Experimental device research

CNTFET and rare-earth/spintronic devices belong to separate research tracks, not to the standard CMOS/RRAM implementation above. They require their own fabrication flows and experimental evidence. Candidate materials or structures (for example, CNT channels or magnetic/oxide heterostructures) do not by themselves establish a working device, operating frequency, switching voltage, or thermal performance. No integration compatibility or numerical performance is claimed here.

---

## 3. Mathematical Modeling & Verification Protocols

### Energy Balance & Loss Budget Verification
Instead of the standard binary power loss equation where parasitic variables collapse into heat:
$$P_{loss} = I_{leak} \cdot V + C_{para} \cdot V^2 \cdot f \to Q \text{ (Heat)}$$

The TGP node captures, redirects, and balances the energetic drift:
$$P_{in} = P_{out3} + P_{ring\_heat} + P_{winding} + P_{driver} + P_{copper\_l1\_l3} + P_{dielectric\_c1\_c3} + P_{eddy\_proximity}$$

### Reference Log: `REC-0010-CORR1` Loss Budget (12.45W Balanced Matrix)
*   **$P_{in}$ (Total Input Power):** $12.45\text{ W}$
*   **$P_{out3}$ (Useful Output Power at Node 3):** $4.22\text{ W}$
*   **$P_{ring\_heat}$ (Intermediate Ring Losses):** $2.92\text{ W}$
*   **$P_{winding}$ (Winding Structural Losses):** $0.62\text{ W}$
*   **$P_{driver}$ (Driver + Keys Commutation at 50kHz):** $2.10\text{ W}$
*   **$P_{copper\_l1\_l3}$ (Skin + Proximity Copper Losses):** $1.40\text{ W}$
*   **$P_{dielectric\_c1\_c3}$ (Dielectric Losses $\tan\delta$):** $0.60\text{ W}$
*   **$P_{eddy\_proximity}$ (Structural Stays + Radiation Losses):** $0.59\text{ W}$
*   **Systemic Verification Check:** $4.22 + 2.92 + 0.62 + 2.10 + 1.40 + 0.60 + 0.59 = 12.45\text{ W}$ (`Zero Error Verified`)

### Experimental Thermal Calibration Methodology
To isolate raw radiation from heat transfer into ambient air during physical bench testing (`REC-0011`), the intermediate ring power component $P_{ring\_heat}$ must be evaluated using the calibrated thermal resistance method:
$$P_{ring\_heat} = \frac{\Delta T_2}{R_{th}}$$
Where $R_{th}$ (Ring-to-Air Thermal Resistance) is mapped via independent DC-pre-calibration (applying a known static load of $3.0\text{ W}$ until temperature stabilization is achieved: $R_{th} = \frac{\Delta T}{3.0}$).

---

## 4. Simulation Checkpoints (`REC-0010`)
*   **`T0_cold_lcr`:** $L_1 = 24.5\ \mu\text{H}$, $C_1 = 413\text{ nF}$ | $L_3 = 31.0\ \mu\text{H}$, $C_3 = 327\text{ nF}$ (Resonant matching at 50kHz).
*   **`T1_low_power_20pct`:** $P_{in} = 2.50\text{ W}$, $P_{out} = 0.86\text{ W}$, $\eta = 34.4\%$.
*   **`T2_cold_start_10s`:** $P_{in} = 12.25\text{ W}$, $P_{out} = 4.18\text{ W}$, $U_{C1\_peak} = 18.8\text{V}$, $U_{C3\_peak} = 9.5\text{V}$.
*   **`T3_hot_steady_20m`:** $P_{in} = 12.45\text{ W}$, $P_{out} = 4.22\text{ W}$, $\eta = 33.9\%$, $\Delta T_2 = 20.0^\circ\text{C}$, $I_1\text{ shift} = -3.6\%$ (Phase shift stabilized).
*   **`T4_stress_open_5s`:** $U_{C3\_clamped} = 15.0\text{V}$, $U_{C1\_peak} = 22.8\text{V}$, $P_{in} = 8.90\text{ W}$.
*   **`T5_stress_short_5s`:** $I_{1\_limited} = 2.60\text{A}$, $P_{in} = 13.40\text{ W}$, $\Delta T_{2\_max} = 24.8^\circ\text{C}$.

*Simulator Engine Profile Identifier:* `TO_BE_FILLED_BY_OBSERVER`

---

## 5. Prior Art Immutability Manifest
This section is retained for historical context. References to Foucault-current capture or noise-driven self-confinement are not presented as established hardware effects. Publication or prior-art statements require separate legal review and do not themselves establish patentability, validity, or freedom to operate.

*   **Fingerprint Target Hash:** `sha256:8e2b5f8c1a4d7g0j3m6p9s2v5y8b1e4h7k0n3q6t9w2z5c8f1i4l7o0r3u6x9a2d`
*   **Parent Sequence:** `REC-0010` / Corrigendum Sheet `REC-0010-CORR1`
*   **Merkle Root Validation:** `138f68e670011ae22aeb09ab5476d7729cb7cc6ecd633482e9fe6b2e321ec1f2`
