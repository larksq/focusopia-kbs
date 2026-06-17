---
doc_type: short
full_text: sources/3665 - Bridge - Basis-Driven Causal Inference Marries VFMs for Domain Generalization.md
---

# 3665. Bridge: Basis-Driven Causal Inference Marries VFMs for Domain Generalization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bridge: Basis-Driven Causal Inference Marries VFMs for Domain Generalization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hong_Bridge_Basis-Driven_Causal_Inference_Marries_VFMs_for_Domain_Generalization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hong_Bridge_Basis-Driven_Causal_Inference_Marries_VFMs_for_Domain_Generalization_CVPR_2026_paper.pdf

## Abstract-backed summary

Detectors often suffer from degraded performance, primarily due to the distributional gap between
the source and target domains. This issue is especially evident in single-source domains with
limited data, as models tend to rely on confounders (e.g., illumination, co-occurrence, and style)
from the source domain, leading to spurious correlations that hinder generalization. To this end,
this paper proposes a novel Basis-driven framework for domain generalization, namely Bridge, that
incorporates causal inference into object detection. By learning the low-rank bases for front-door
adjustment, Bridge blocks confounders' effects to mitigate spurious correlations, while
simultaneously refining representations by filtering redundant and task-irrelevant components.Bridge
can be seamlessly integrated with both discriminative (e.g., DINOv2/3, SAM) and generative (e.g.,
Stable Diffusion) Vision Foundation Models (VFMs). Extensive experiments across multiple domain
generalization object detection datasets, i.e., Cross-Camera, Adverse Weather, Real-to-Artistic,
Diverse Weather Datasets, and Diverse Weather DroneVehicle (our newly augmented real-world UAV-based
benchmark), underscore the superiority of our proposed method over previous state-of-the-art
approaches. The project page is available at: https://mingbohong.github.io/Bridge/.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3665 - Bridge - Basis-Driven Causal Inference Marries VFMs for Domain Generalization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hong, Mingbo, Liu, Feng, Gevaert, Caroline, Vosselman, George, Cheng, Hao

