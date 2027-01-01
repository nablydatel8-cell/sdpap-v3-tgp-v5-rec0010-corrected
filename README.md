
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

### Power-electronics loss budget (reported 50 kHz case)

This section concerns the reported low-frequency power-converter model and its loss budget. It is separate from the candidate CMOS/RRAM memory and experimental device tracks in Section 2. The figures below are transcribed from the source record; this repository has not independently reproduced the simulation or verified the measurements.

For a control volume in steady state, a useful accounting identity is:

$$P_{\mathrm{in}} = P_{\mathrm{out}} + \sum_i P_{\mathrm{loss},i}$$

The terms must refer to non-overlapping measured or modeled paths and use a consistent boundary. For example, leakage contributes $P_{\mathrm{leak}} = V I_{\mathrm{leak}}$ when the voltage and current are defined at the same element. A capacitive switching estimate may scale as $P_{\mathrm{switch}} \approx C V^2 f$, with the coefficient depending on the waveform and switching convention. Neither expression establishes that a system recovers parasitic energy; losses must be accounted for rather than described as redirected without evidence.

#### Source-reported `REC-0010-CORR1` budget

*   **Input power, $P_{\mathrm{in}}$:** $12.45\ \mathrm{W}$
*   **Output power at node 3, $P_{\mathrm{out3}}$:** $4.22\ \mathrm{W}$
*   **Intermediate-ring term, $P_{\mathrm{ring}}$:** $2.92\ \mathrm{W}$
*   **Winding loss, $P_{\mathrm{winding}}$:** $0.62\ \mathrm{W}$
*   **Driver and switching-device commutation loss at 50 kHz, $P_{\mathrm{driver}}$:** $2.10\ \mathrm{W}$
*   **Copper skin- and proximity-effect loss in L1–L3, $P_{\mathrm{Cu,L1-L3}}$:** $1.40\ \mathrm{W}$
*   **Dielectric loss in C1–C3, $P_{\mathrm{diel,C1-C3}}$:** $0.60\ \mathrm{W}$; the loss tangent is written $\tan\delta$.
*   **Reported structural and radiation-related term, $P_{\mathrm{other}}$:** $0.59\ \mathrm{W}$; its physical contents need a defined measurement boundary.

The listed output and loss terms sum arithmetically to $12.45\ \mathrm{W}$. This verifies only the arithmetic, not the physical completeness, independence, or experimental validity of the terms. The source labels this a balanced matrix; that label is not an independent verification.

#### Thermal-resistance relation

For a defined thermal path in steady state, thermal resistance is

$$R_{\mathrm{th}} = \frac{\Delta T}{P_{\mathrm{heat}}}\quad [\mathrm{K/W}], \qquad
P_{\mathrm{heat}} = \frac{\Delta T}{R_{\mathrm{th}}}.$$

A calibration using a known $3.0\ \mathrm{W}$ heat input therefore gives $R_{\mathrm{th}} = \Delta T_{\mathrm{cal}}/(3.0\ \mathrm{W})$. The temperature difference must be measured across the same defined path after reaching steady state. These relations alone do not separate radiation from convection or conduction; that requires an appropriate test setup and independent measurements. The source record does not provide enough information here to establish such isolation.

---

## 4. Simulation Checkpoints (`REC-0010`)
The entries below are source-reported checkpoints for the 50 kHz power-electronics model. They are not measurements of the CMOS/RRAM or spintronic device proposals in Section 2, and they have not been independently reproduced in this repository.

*   **`T0_cold_lcr`:** $L_1 = 24.5\ \mu\mathrm{H}$, $C_1 = 413\ \mathrm{nF}$; $L_3 = 31.0\ \mu\mathrm{H}$, $C_3 = 327\ \mathrm{nF}$. The ideal LC resonance estimates are approximately 50.0 kHz for both pairs, using $f_0 = 1/(2\pi\sqrt{LC})$; this calculation does not validate the complete converter.
*   **`T1_low_power_20pct`:** reported $P_{\mathrm{in}} = 2.50\ \mathrm{W}$, $P_{\mathrm{out}} = 0.86\ \mathrm{W}$, and $\eta = 34.4\%$.
*   **`T2_cold_start_10s`:** reported $P_{\mathrm{in}} = 12.25\ \mathrm{W}$, $P_{\mathrm{out}} = 4.18\ \mathrm{W}$, $U_{C1,\mathrm{peak}} = 18.8\ \mathrm{V}$, and $U_{C3,\mathrm{peak}} = 9.5\ \mathrm{V}$.
*   **`T3_hot_steady_20m`:** reported $P_{\mathrm{in}} = 12.45\ \mathrm{W}$, $P_{\mathrm{out}} = 4.22\ \mathrm{W}$, $\eta = 33.9\%$, $\Delta T_2 = 20.0^\circ\mathrm{C}$, and an $I_1$ shift of $-3.6\%$.
*   **`T4_stress_open_5s`:** reported $U_{C3,\mathrm{clamped}} = 15.0\ \mathrm{V}$, $U_{C1,\mathrm{peak}} = 22.8\ \mathrm{V}$, and $P_{\mathrm{in}} = 8.90\ \mathrm{W}$.
*   **`T5_stress_short_5s`:** reported $I_{1,\mathrm{limited}} = 2.60\ \mathrm{A}$, $P_{\mathrm{in}} = 13.40\ \mathrm{W}$, and $\Delta T_{2,\mathrm{max}} = 24.8^\circ\mathrm{C}$.

*Simulator Engine Profile Identifier:* `TO_BE_FILLED_BY_OBSERVER`

---

## 5. Prior Art Immutability Manifest
This section is retained for historical context. References to Foucault-current capture or noise-driven self-confinement are not presented as established hardware effects. Publication or prior-art statements require separate legal review and do not themselves establish patentability, validity, or freedom to operate.

*   **Fingerprint Target Hash:** `sha256:8e2b5f8c1a4d7g0j3m6p9s2v5y8b1e4h7k0n3q6t9w2z5c8f1i4l7o0r3u6x9a2d`
*   **Parent Sequence:** `REC-0010` / Corrigendum Sheet `REC-0010-CORR1`
*   **Merkle Root Validation:** `138f68e670011ae22aeb09ab5476d7729cb7cc6ecd633482e9fe6b2e321ec1f2`
