---
source_original_title: "Simulating the dynamics of an SU(2) matrix model on a trapped-ion quantum computer"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "su-2-matrix-model-de80819e"
source_nickname: "SU(2) Matrix Model"
doc_type: short
full_text: sources/su-2-matrix-model-de80819e.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/reward-hacking-1619
  - focusopia/cluster/reward-hacking-1950
  - focusopia/cluster/reward-hacking-1978
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# SU(2) Matrix Model

This paper reports the **first digital quantum simulation of a bosonic matrix model** on the Quantinuum System Model H2 trapped-ion quantum computer. The work targets a **non-equilibrium SU(2) gauge theory** with a quartic potential, chosen because it is small enough to validate against exact classical solutions while still capturing the non-local structure of larger matrix models.

## Core contribution

The main contribution is an end-to-end demonstration of real-time dynamics simulation for a matrix model, with a careful breakdown of the dominant error sources:

- **Hilbert space truncation**: loss from representing the theory in a finite Fock basis
- **Trotterization error**: approximation error from digitizing time evolution
- **Hardware noise**: device-level imperfections on the trapped-ion processor

The authors use the **Loschmidt echo** as the primary dynamical observable to compare quantum hardware results with classical references.

## Methods and ideas

### Gauge-theory simulation in a truncated basis
The model is formulated as an SU(2) gauge theory with a quartic potential. Because such models are naturally constrained by gauge symmetry, the simulation is sensitive to violations introduced by finite-depth circuits and noise.

### Post-selection for symmetry preservation
A notable technical result is a new **post-selection scheme** that identifies and discards states violating gauge symmetry in the Fock basis. This acts as an error-filtering mechanism and can modestly improve fidelity at small system sizes.

### Zero-noise extrapolation
The study also applies **zero-noise extrapolation**. Combined with post-selection, it yields incremental gains, but the improvement does not scale well to larger systems.

## Findings

The paper concludes that while these mitigation techniques help in small-scale experiments, they are not sufficient for scaling to more complex matrix models. The dominant barriers are:

- limited qubit resources
- circuit depth growth
- the difficulty of maintaining gauge constraints under noise

The authors therefore emphasize the need for:

- better compilation strategies
- improved unitary synthesis
- deeper runtime error handling
- stronger error detection and eventual error correction

## Why it matters

This work establishes a practical foundation for **digital quantum simulation** of matrix models and connects to broader questions in quantum chaos, black holes, and holography. It shows that the physics is already interesting at small scales, but also that scaling to holographically relevant regimes remains a major challenge.

## Related concepts

- [[concepts/quantum-simulation]]
- [[concepts/gauge-symmetry]]
- [[concepts/error-mitigation]]
- [[concepts/trotterization]]
- [[concepts/post-selection]]
- [[concepts/hamiltonian-dynamics]]
- [[concepts/quantum-chaos]]
- [[concepts/holography]]

## Source metadata

- **Authors:** Gavin S. Hartnett, Haoran Liao, Enrico Rinaldi
- **Published:** 2026-04-15
- **Venue:** arXiv
- **ArXiv ID:** 2604.14094v1


## Related Concepts
- [[concepts/gauge-symmetry-preservation]]
- [[concepts/constraint-guided-generation]]
- [[concepts/compiler-hint-synthesis]]
- [[concepts/diagnostic-aware-refinement]]
- [[concepts/multi-modal-verification]]
- [[concepts/specification-validation]]
- [[concepts/probabilistic-program-synthesis]]
