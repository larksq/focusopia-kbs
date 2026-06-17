---
source_original_title: "Reconfiguring flexibility in renewable power-to-ammonia systems using molten-salt thermal energy storage in the ammonia synthesis loop: A coordinated electro-hydrogen-thermal scheduling approach"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "rep2a-thermal-scheduling-22031974"
source_nickname: "ReP2A Thermal Scheduling"
doc_type: short
full_text: sources/rep2a-thermal-scheduling-22031974.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# ReP2A Thermal Scheduling

This paper proposes a coordinated electro-hydrogen-thermal scheduling framework for renewable power-to-ammonia (ReP2A) systems by integrating molten-salt thermal energy storage (MS-TES) into the ammonia synthesis loop.

## Main contribution

The core idea is to use MS-TES to buffer renewable intermittency so that fluctuations in wind and solar power do not directly destabilize the ammonia synthesis reactor (ASR). By decoupling hydrogen supply variability from reactor thermal dynamics, the approach improves flexibility, reduces thermal cycling, and supports more stable operation under renewable uncertainty.

## What the model does

The authors build a state-space model of the ASR and MS-TES thermal dynamics, then formulate an optimization problem that coordinates:

- ammonia synthesis operation
- hydrogen production
- battery energy storage (BES)
- hydrogen storage (HS)

The scheduling problem is expressed as a [[concepts/mixed-integer-linear-programming|mixed-integer linear program (MILP)]], and then extended with [[concepts/information-gap-decision-theory|information gap decision theory (IGDT)]] to handle uncertainty in renewable generation.

## Key findings

- MS-TES improves reactor thermal stability and overall system flexibility.
- Thermal storage reduces the need for large battery capacity.
- A configuration with small BES, HS, and MS-TES can perform nearly as well as a large-BES system, but at lower investment cost.
- Year-round simulations show that MS-TES avoids ASR start-up and shutdown events and yields higher net revenue under variable renewable conditions.

## Why it matters

The paper shows that flexibility in power-to-ammonia systems does not need to come only from electrical storage. Adding [[concepts/thermal-energy-storage|thermal energy storage]] inside the synthesis loop can shift the flexibility bottleneck, improve equipment lifetime, and lower total system cost.

## Related concepts

- [[concepts/renewable-ammonia-systems]]
- [[concepts/thermal-energy-storage]]
- [[concepts/hydrogen-storage]]
- [[concepts/battery-energy-storage]]
- [[concepts/robust-scheduling-under-uncertainty]]
- [[concepts/industrial-process-flexibility]]

## Notes

Although this source was collected under a topic about program synthesis and symbolic reasoning, its actual contribution is in energy systems optimization rather than computational reasoning or ARC-style problem solving.

## Related Concepts
- [[concepts/parametric-robust-optimization]]
- [[concepts/offline-online-optimization]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/size-aware-optimization]]
- [[concepts/closed-loop-ai-optimization]]
