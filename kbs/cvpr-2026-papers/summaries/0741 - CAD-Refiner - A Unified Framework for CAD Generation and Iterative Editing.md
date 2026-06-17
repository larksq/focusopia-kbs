---
doc_type: short
full_text: sources/0741 - CAD-Refiner - A Unified Framework for CAD Generation and Iterative Editing.md
---

# 0741. CAD-Refiner: A Unified Framework for CAD Generation and Iterative Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** CAD-Refiner: A Unified Framework for CAD Generation and Iterative Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yuan_CAD-Refiner_A_Unified_Framework_for_CAD_Generation_and_Iterative_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yuan_CAD-Refiner_A_Unified_Framework_for_CAD_Generation_and_Iterative_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Computer-Aided Design (CAD) modeling underpins a wide range of industrial applications. During the
conceptual design phase, designers often refine initial solutions iteratively to achieve desired
results. A key goal of AI-assisted CAD is to support the full modeling workflow from initial
generation to iterative refinement. However, most existing approaches treat generation and editing
as separate tasks, hindering coherence and adaptability in real-world scenarios. To address this
limitation, we propose CAD-Refiner, a unified framework that supports free-form multimodal inputs
and enables iterative refinement over previously generated results. Specifically, we design an agent
named CAD Insighter that interprets multimodal inputs into topological structure graphs, which
explicitly represent the fundamental elements and their relationships within CAD objects. We then
propose a carefully designed decoder architecture and a Sequence Injection Strategy (SIS) to enable
multiple applications within a unified modeling framework. Furthermore, we propose CAD Checker, an
error-aware feedback module that performs geometry-based reward shaping during optimization,
enhancing modeling quality and geometric validity. Additionally, we introduce MMCAD, a multimodal
extension of DeepCAD tailored for CAD generation and editing. Extensive experiments demonstrate the
effectiveness of CAD-Refiner across multiple tasks.

## Key concepts

- [[concepts/cad-modeling|CAD Modeling]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0741 - CAD-Refiner - A Unified Framework for CAD Generation and Iterative Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yuan, Meng, Lin, Dawei, Xie, Hongxia, Wu, Tieru, Ma, Rui

