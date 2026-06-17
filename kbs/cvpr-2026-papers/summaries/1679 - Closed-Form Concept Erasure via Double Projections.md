---
doc_type: short
full_text: sources/1679 - Closed-Form Concept Erasure via Double Projections.md
---

# 1679. Closed-Form Concept Erasure via Double Projections

**Source type:** CVPR 2026 accepted paper
**Paper title:** Closed-Form Concept Erasure via Double Projections
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Closed-Form_Concept_Erasure_via_Double_Projections_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Closed-Form_Concept_Erasure_via_Double_Projections_CVPR_2026_paper.pdf

## Abstract-backed summary

While modern generative models such as diffusion-based architectures have enabled impressive
creative capabilities, they also raise important safety and ethical risks. These concerns have led
to growing interest in concept erasure, the process of removing unwanted concepts from model
representations. Existing approaches often achieve strong erasure performance but rely on iterative
optimization and may inadvertently distort unrelated concepts. In this work, we present a simple yet
principled alternative: a linear transformation framework that achieves concept erasure
analytically, without any training. Our method adapts a pretrained model through two sequential,
closed-form steps: first, computing a proxy projection of the target concept, and second, applying a
constrained transformation within the left null space of known concept directions. This design
yields a deterministic and geometrically interpretable procedure for safe, efficient, and
theory-grounded concept removal. Across a wide range of experiments, including object and style
erasure on multiple Stable Diffusion variants and the flow-matching model (FLUX), our approach
matches or surpasses the performance of state-of-the-art methods while preserving non-target
concepts more faithfully. Requiring only a few seconds to apply, it offers a lightweight and drop-in
tool for controlled model editing, advancing the goal of safer and more responsible generative
models.

## Key concepts

- [[concepts/concept-erasure|Concept Erasure]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/safety-alignment|Safety Alignment]]

## Source note

- [[sources/1679 - Closed-Form Concept Erasure via Double Projections]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Chi, Cheng, Jingpu, Wang, Zhixian, Liu, Ping

