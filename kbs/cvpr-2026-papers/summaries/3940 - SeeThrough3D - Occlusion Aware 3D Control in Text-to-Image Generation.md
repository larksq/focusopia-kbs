---
doc_type: short
full_text: sources/3940 - SeeThrough3D - Occlusion Aware 3D Control in Text-to-Image Generation.md
---

# 3940. SeeThrough3D: Occlusion Aware 3D Control in Text-to-Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SeeThrough3D: Occlusion Aware 3D Control in Text-to-Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Agrawal_SeeThrough3D_Occlusion_Aware_3D_Control_in_Text-to-Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Agrawal_SeeThrough3D_Occlusion_Aware_3D_Control_in_Text-to-Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

We identify occlusion reasoning as a fundamental yet overlooked aspect for 3D layout-conditioned
generation. It is essential for synthesizing partially occluded objects with depth-consistent
geometry and scale. While existing methods can generate realistic scenes that follow input layouts,
they often fail to model precise inter-object occlusions. We propose SeeThrough3D, a model for 3D
layout conditioned generation that explicitly models occlusions. We introduce an occlusion-aware 3D
scene representation (OSCR), where objects are depicted as translucent 3D boxes placed within a
virtual environment and rendered from desired camera viewpoint. The transparency encodes hidden
object regions, enabling the model to reason about occlusions, while the rendered viewpoint provides
explicit camera control during generation. We condition a pretrained flow based text-to-image image
generation model by introducing a set of visual tokens derived from our rendered 3D representation.
Furthermore, we apply masked self-attention to accurately bind each object bounding box to its
corresponding textual description, enabling accurate generation of multiple objects without object
attribute mixing. To train the model, we construct a synthetic dataset with diverse multi-object
scenes with strong inter-object occlusions. SeeThrough3D generalizes effectively to unseen object
categories and enables precise 3D layout control with realistic occlusions and consistent camera
control.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3940 - SeeThrough3D - Occlusion Aware 3D Control in Text-to-Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Agrawal, Vaibhav, Parihar, Rishubh, Bhat, Pradhaan S, Sarvadevabhatla, Ravi Kiran, Radhakrishnan, Venkatesh Babu

