---
source_original_title: "Communication-Aware Synthesis of Safety Controller for Networked Control Systems"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "networked-safety-controller-10867f06"
source_nickname: "Networked Safety Controller"
doc_type: short
full_text: sources/networked-safety-controller-10867f06.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2241
---

# Networked Safety Controller

## Summary
This paper presents a method for synthesizing safety controllers for discrete-time linear networked control systems (NCS) operating under unknown disturbances and imperfect communication. The main idea is to guarantee safety by constructing **ellipsoidal robust safety invariant (RSI) sets** and checking their invariance through **linear matrix inequalities (LMIs)** solved via **semi-definite programming (SDP)**.

Unlike approaches that require explicit modeling of the communication channel, this framework handles controller synthesis and communication errors jointly in a single optimization-based procedure. This makes the method attractive for safety-critical systems where packet loss, delays, or other communication imperfections may affect control performance.

## Key ideas
- **Safety controller synthesis** for discrete-time linear systems
- **Unknown disturbances** handled in the robustness formulation
- **Imperfect communication channels** incorporated without explicit channel modeling
- **Ellipsoidal RSI sets** used as the core safety certificate
- **LMI/SDP formulation** enables computational verification and synthesis

## Findings and contribution
The contribution is a safety-oriented synthesis pipeline that combines robust control and optimization to ensure invariance under both disturbances and communication issues. The approach is designed to be conservative enough to provide guarantees, while still practical enough to solve with standard SDP tools.

A cruise control case study shows that the proposed controller can preserve safety even when multiple communication imperfections and unexpected disturbances occur simultaneously.

## Relevance to the topic
Although this work is primarily a control-theoretic safety synthesis paper rather than a symbolic reasoning system, it connects to the broader theme of [[concepts/symbolic-reasoning]] through its use of structured mathematical constraints, formal guarantees, and optimization-based synthesis. It is also relevant to [[concepts/program-synthesis]] as an example of generating a controller from specifications rather than hand-designing it.

## Takeaway
The paper demonstrates that safety-critical controller synthesis can be framed as a formal optimization problem that remains robust to both plant uncertainty and communication unreliability.

## Related Concepts
- [[concepts/certificate-based-control]]
- [[concepts/parametric-robust-optimization]]
- [[concepts/reachability-analysis]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/abstraction-based-control-synthesis]]
- [[concepts/data-driven-control]]
- [[concepts/distributed-control]]
- [[concepts/offline-online-optimization]]
