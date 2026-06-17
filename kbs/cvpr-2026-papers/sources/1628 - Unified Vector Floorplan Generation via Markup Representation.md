---
doc_type: source
venue: CVPR 2026
paper_index: 1628
---

# 1628. Unified Vector Floorplan Generation via Markup Representation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shiohara_Unified_Vector_Floorplan_Generation_via_Markup_Representation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shiohara_Unified_Vector_Floorplan_Generation_via_Markup_Representation_CVPR_2026_paper.pdf
- Authors: Shiohara, Kaede, Yamasaki, Toshihiko
- Local PDF: not downloaded

## Linked summary

- [[summaries/1628 - Unified Vector Floorplan Generation via Markup Representation]]

## Concepts

- [[concepts/image-vectorization|Image Vectorization]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Automatic residential floorplan generation has long been a central challenge bridging architecture
and computer graphics, aiming to make spatial design more efficient and accessible. While early
methods based on constraint satisfaction or combinatorial optimization ensure feasibility, they lack
diversity and flexibility. Recent generative models achieve promising results but struggle to
generalize across heterogeneous conditional tasks, such as generation from site boundaries, room
adjacency graphs, or partial layouts, due to their suboptimal representations. To address this gap,
we introduce Floorplan Markup Language (FML), a general representation that encodes floorplan
information within a single structured grammar, which casts the entire floorplan generation problem
into a next token prediction task. Leveraging FML, we develop a transformer-based generative model,
Floorplan Markup Language Model (FMLM), capable of producing high-fidelity and functional floorplans
under diverse conditions. Comprehensive experiments on the RPLAN dataset demonstrate that FMLM,
despite being a single model, surpasses the previous task-specific state-of-the-art methods.

