---
doc_type: short
full_text: sources/1478 - Efficiency Follows Global-Local Decoupling.md
---

# 1478. Efficiency Follows Global-Local Decoupling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Efficiency Follows Global-Local Decoupling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Efficiency_Follows_Global-Local_Decoupling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Efficiency_Follows_Global-Local_Decoupling_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern vision models must capture image-level context without sacrificing local detail while
remaining computationally affordable. We revisit this tradeoff and advance a simple principle:
decouple the roles of global reasoning and local representation. To operationalize this principle,
we introduce ConvNeur, a two-branch architecture in which a lightweight neural memory branch
aggregates global context on a compact set of tokens, and a locality-preserving branch extracts fine
structure. A learned gate lets global cues modulate local features without entangling their
objectives. This separation yields subquadratic scaling with image size, retains inductive priors
associated with local processing, and reduces overhead relative to fully global attention. On
standard classification, detection, and segmentation benchmarks, ConvNeur matches or surpasses
comparable alternatives at similar or lower compute and offers favorable accuracy versus latency
trade-offs at similar budgets. These results support the view that efficiency follows global-local
decoupling.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1478 - Efficiency Follows Global-Local Decoupling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Zhenyu, Pei, Gensheng, Chen, Tao, Zhou, Yichao, Zhou, Tianfei, Yao, Yazhou, Shen, Fumin

