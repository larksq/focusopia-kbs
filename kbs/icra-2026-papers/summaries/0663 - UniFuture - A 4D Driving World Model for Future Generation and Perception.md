---
doc_type: short
full_text: sources/0663 - UniFuture - A 4D Driving World Model for Future Generation and Perception.md
---

# 0663. UniFuture: A 4D Driving World Model for Future Generation and Perception

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** UniFuture: A 4D Driving World Model for Future Generation and Perception
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.13587v2
- PDF: https://arxiv.org/pdf/2503.13587v2

## Abstract-backed summary

We present UniFuture, a unified 4D Driving World Model designed to simulate the dynamic evolution of
the 3D physical world. Unlike existing driving world models that focus solely on 2D pixel-level
video generation (lacking geometry) or static perception (lacking temporal dynamics), our approach
bridges appearance and geometry to construct a holistic 4D representation. Specifically, we treat
future RGB images and depth maps as coupled projections of the same 4D reality and model them
jointly within a single framework. To achieve this, we introduce a Dual-Latent Sharing (DLS) scheme,
which maps visual and geometric modalities into a shared spatio-temporal latent space, implicitly
entangling texture with structure. Furthermore, we propose a Multi-scale Latent Interaction (MLI)
mechanism, which enforces bidirectional consistency: geometry constrains visual synthesis to prevent
structural hallucinations, while visual semantics refine geometric estimation. During inference,
UniFuture can forecast high-fidelity, geometrically consistent 4D scene sequences (image-depth
pairs) from a single current frame. Extensive experiments on the nuScenes and Waymo datasets
demonstrate that our method outperforms specialized models in both future generation and geometry
perception, highlighting the efficacy of unified 4D modeling for autonomous driving. The code is
available at https://github.com/dk-liang/UniFuture.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/high-fidelity|High Fidelity]]
- [[concepts/spatio-temporal|Spatio Temporal]]

## Source note

- [[sources/0663 - UniFuture - A 4D Driving World Model for Future Generation and Perception]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Dingkang Liang, Dingyuan Zhang, Xin Zhou, Sifan Tu, Tianrui Feng, Xiaofan Li, Yumeng Zhang, Mingyang Du, Xiao Tan, Xiang Bai

