---
source_original_title: "Signal Temporal Logic Verification and Synthesis Using Deep Reachability Analysis and Layered Control Architecture"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "stl-reachability-synthesis-bbff42cf"
source_nickname: "STL Reachability Synthesis"
doc_type: short
full_text: sources/stl-reachability-synthesis-bbff42cf.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/penalty-methods-2248
---

# STL Reachability Synthesis

## Overview
This paper presents an STL-based framework for **verifying mission feasibility** and **synthesizing safe control** policies from temporal-logic specifications. The core idea is to combine **deep reachability analysis** with a **layered planning and control architecture** so that a system can both determine whether a Signal Temporal Logic (STL) mission is achievable and execute it robustly.

## Main Contributions
- **Feasibility checking for STL missions** using a **backward reachable tube (BRT)**, which identifies states from which the STL specification can be satisfied.
- Support for **multiple reach-avoid (MRA)** problems, extending the framework to more general STL specifications.
- A **deep neural network approximation** for reachability analysis that dramatically reduces computation time, reported as about **1000× faster** than a baseline method.
- A **layered control architecture** that combines:
  - **MILP** for global planning
  - **MPC** for local control execution
- Robust handling of **unexpected obstacle behavior** not explicitly encoded in the environment model or STL specification.

## Key Ideas
### Deep Reachability for Verification
The framework first computes a backward reachable tube to determine whether the STL mission is feasible. This turns temporal-logic verification into a reachability problem over system states. The use of a deep model helps approximate this expensive computation efficiently.

### Layered Planning and Control
After feasibility is established, the system uses a two-level execution stack:
- **MILP** chooses a globally valid plan that satisfies the verified STL constraints.
- **MPC** tracks and adjusts the plan locally, enabling online correction when the environment behaves unexpectedly.

### Robust Mission Execution
A major benefit of the approach is that it can tolerate obstacle behaviors not anticipated in the original model. This makes the method more reliable for mission execution than pure offline planning.

## Findings
- The proposed deep reachability approach can compute STL feasibility much faster than baseline reachability methods.
- The combined MILP/MPC pipeline can successfully carry out missions that satisfy the verified STL constraints.
- The architecture is positioned as a practical bridge between **formal specification** and **real-time control**.

## Relevance
This work is relevant to [[concepts/symbolic-reasoning]] and [[concepts/temporal-logic]] because it shows how formal specifications can guide planning and control. It also connects to broader themes in [[concepts/program-synthesis]] by illustrating a structured pipeline for deriving executable behavior from high-level constraints, though the method is more control-theoretic than classical synthesis.

## Takeaway
The paper demonstrates that STL-based mission specification can be made practical by pairing **learned reachability approximations** with **symbolic optimization and feedback control**, yielding a scalable and robust verification-and-synthesis workflow.

## Related Concepts
- [[concepts/reachability-based-verification]]
- [[concepts/temporal-logic-synthesis]]
- [[concepts/safety-verification]]
- [[concepts/system-level-control]]
- [[concepts/compositional-reasoning]]
- [[concepts/abstraction-learning]]
- [[concepts/simulation-functions]]
