---
doc_type: short
full_text: sources/0505 - It's Never Too Late - Noise Optimization for Collapse Recovery in Trained Diffusion Models.md
---

# 0505. It's Never Too Late: Noise Optimization for Collapse Recovery in Trained Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** It's Never Too Late: Noise Optimization for Collapse Recovery in Trained Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Harrington_Its_Never_Too_Late_Noise_Optimization_for_Collapse_Recovery_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Harrington_Its_Never_Too_Late_Noise_Optimization_for_Collapse_Recovery_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Contemporary text-to-image models exhibit a surprising degree of mode collapse, as can be seen when
sampling several images given the same text prompt. Previous work has attempted to address this
issue by steering the model using guidance mechanisms, or by generating a large pool of candidates
and refining them. In this work, we take a different direction and aim for diversity in generations
via noise optimization. Specifically, we show that a simple noise optimization objective can
mitigate mode collapse while preserving the fidelity of the base model. We also analyze the
frequency characteristics of the noise and show that alternative noise initializations with
different frequency profiles can improve both optimization and search. Our experiments demonstrate
that noise optimization yields superior results in terms of generation quality and diversity.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0505 - It's Never Too Late - Noise Optimization for Collapse Recovery in Trained Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Harrington, Anne, Koepke, A. Sophia, Karthik, Shyamgopal, Darrell, Trevor, Efros, Alexei A.

