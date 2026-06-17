---
doc_type: source
venue: ICRA 2026
paper_index: 1176
---

# 1176. Aion: Towards Hierarchical 4D Scene Graphs with Temporal Flow Dynamics

## Provenance

- arXiv: http://arxiv.org/abs/2512.11903v2
- PDF: https://arxiv.org/pdf/2512.11903v2
- Authors: Iacopo Catalano, Eduardo Montijano, Javier Civera, Julio A. Placed, Jorge Pena-Queralta
- Local PDF: not downloaded

## Linked summary

- [[summaries/1176 - Aion - Towards Hierarchical 4D Scene Graphs with Temporal Flow Dynamics]]

## Concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/complex-dynamics|Complex Dynamics]]
- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/environments-requires|Environments Requires]]

## Abstract

Autonomous navigation in dynamic environments requires spatial representations that capture both
semantic structure and temporal evolution. 3D Scene Graphs (3DSGs) provide hierarchical
multi-resolution abstractions that encode geometry and semantics, but existing extensions toward
dynamics largely focus on individual objects or agents. In parallel, Maps of Dynamics (MoDs) model
typical motion patterns and temporal regularities, yet are usually tied to grid-based
discretizations that lack semantic awareness and do not scale well to large environments. In this
paper we introduce Aion, a framework that embeds temporal flow dynamics directly within a
hierarchical 3DSG, effectively incorporating the temporal dimension. Aion employs a graph-based
sparse MoD representation to capture motion flows over arbitrary time intervals and attaches them to
navigational nodes in the scene graph, yielding more interpretable and scalable predictions that
improve planning and interaction in complex dynamic environments. We provide the code at
https://github.com/IacopomC/aion

