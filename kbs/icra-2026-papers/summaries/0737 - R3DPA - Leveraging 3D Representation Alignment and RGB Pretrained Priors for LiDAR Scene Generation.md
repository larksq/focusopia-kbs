---
doc_type: short
full_text: sources/0737 - R3DPA - Leveraging 3D Representation Alignment and RGB Pretrained Priors for LiDAR Scene Generation.md
---

# 0737. R3DPA: Leveraging 3D Representation Alignment and RGB Pretrained Priors for LiDAR Scene Generation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** R3DPA: Leveraging 3D Representation Alignment and RGB Pretrained Priors for LiDAR Scene Generation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.07692v2
- PDF: https://arxiv.org/pdf/2601.07692v2

## Abstract-backed summary

LiDAR scene synthesis is an emerging solution to scarcity in 3D data for robotic tasks such as
autonomous driving. Recent approaches employ diffusion or flow matching models to generate realistic
scenes, but 3D data remains limited compared to RGB datasets with millions of samples. We introduce
R3DPA, the first LiDAR scene generation method to unlock image-pretrained priors for LiDAR point
clouds, and leverage self-supervised 3D representations for state-of-the-art results. Specifically,
we (i) align intermediate features of our generative model with self-supervised 3D features, which
substantially improves generation quality; (ii) transfer knowledge from large-scale image-pretrained
generative models to LiDAR generation, mitigating limited LiDAR datasets; and (iii) enable point
cloud control at inference for object inpainting and scene mixing with solely an unconditional
model. On the KITTI-360 benchmark R3DPA achieves state of the art performance. Code and pretrained
models are available at https://github.com/valeoai/R3DPA.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/point-cloud|Point Cloud]]
- [[concepts/point-clouds|Point Clouds]]

## Source note

- [[sources/0737 - R3DPA - Leveraging 3D Representation Alignment and RGB Pretrained Priors for LiDAR Scene Generation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Nicolas Sereyjol-Garros, Ellington Kirby, Victor Besnier, Nermin Samet

