---
source_original_title: "A Narrowband Fully-Analog Multi-Antenna Transmitter"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "analog-multi-antenna-transmitter-120939ae"
source_nickname: "Analog Multi-Antenna Transmitter"
doc_type: short
full_text: sources/analog-multi-antenna-transmitter-120939ae.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/program-slicing-1983
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Analog Multi-Antenna Transmitter

This paper proposes a **narrowband fully-analog $N$-antenna transmitter** that can emulate the behavior of a narrowband fully-digital array while using only passive RF hardware and tunable phase-control elements.

## Core idea

The transmitter starts from a **single coherent RF tone** and synthesizes an arbitrary complex excitation vector $\bm x[m]\in\mathbb{C}^N$ with fixed total power $\|\bm x[m]\|_2^2 = P$ for each symbol interval. Instead of controlling amplitudes digitally, it uses a **passive interferometric programmable network** whose transfer is unitary in the ideal lossless case, so power is redistributed among antenna ports without dissipative amplitude control.

This framing turns waveform generation into a **unitary state-preparation problem**: program a unitary family $\bm V(\bm\varphi)$ so that

$\bm V(\bm\varphi)\bm e_1 = \bm c$, where $\bm c = \bm x / \sqrt{P}$ and $\|\bm c\|_2 = 1$.

## Programming mechanism

The paper gives a constructive design with a **closed-form programming rule**:

- A **binary magnitude-splitting tree** allocates the desired per-antenna magnitudes $|c_n|$ using $N-1$ tunable split ratios.
- A **per-antenna output phase bank** sets the target phases using $N$ tunable phase shifts.

Together, the architecture uses **$2N-1$ real tunable degrees of freedom** and supports a **deterministic $O(N)$ programming procedure** with no iterative optimization. That makes the approach suitable for **symbol-by-symbol updates** if the underlying phase-control technology is fast enough.

## Findings

The authors model RF-front-end DC power using representative COTS components and compare the proposed architecture with an equivalent COTS fully-digital array. For **$N \le 16$**, the results indicate **significant RF-front-end power savings** for the fully-analog design.

## Significance

The paper is positioned as a **proof of concept** for a narrowband fully-analog transmitter. Its main contribution is showing that arbitrary complex antenna excitation can be realized through a **structured unitary synthesis procedure** rather than iterative digital precoding.

## Related concepts

- [[concepts/unitary-state-preparation]]
- [[concepts/passive-programmable-networks]]
- [[concepts/analog-vs-digital-precoding]]
- [[concepts/closed-form-programming]]
- [[concepts/rf-power-efficiency]]

## One-line takeaway

A passive unitary RF network can synthesize arbitrary narrowband multi-antenna excitations with closed-form control and lower front-end power than a comparable digital array.

## Related Concepts
- [[concepts/program-synthesis]]
- [[concepts/equational-reasoning]]
- [[concepts/compiler-optimizations]]
- [[concepts/resource-theories]]
- [[concepts/symbolic-model-synthesis]]
