---
doc_type: short
full_text: sources/2116 - Flow Matching for Multimodal Distributions.md
---

# 2116. Flow Matching for Multimodal Distributions

**Source type:** CVPR 2026 accepted paper
**Paper title:** Flow Matching for Multimodal Distributions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Flow_Matching_for_Multimodal_Distributions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_Flow_Matching_for_Multimodal_Distributions_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently, vision foundation models have been shown to boost the efficiency of flow-based generative
models by revealing the intrinsic union-of-manifold structures and lowering the complexity of the
latent/target distribution. In this paper, we exploit the multimodality aspect of the
union-of-manifold structures, and aim to further improve the learning and inference efficiency for
flow-matching models. To this end, we propose an efficient source and coupling co-design method
termed Mixture-Modeling Flow Matching (MM-FM), by integrating a data-adaptive multimodal source
distribution (implemented as Gaussian mixture models) and mode-dependent data coupling. The former
shortens the distance between the source and the target, and the latter promotes local and
straighter flows. We also derive theoretical results to confirm our intuition in a quantitative
sense. In our experiments on ImageNet256x256 with multimodal DINOv2-B latents, MM-FM exhibits
superior learning efficiency and state-of-the-art unconditional generation quality: FID=2.74 with
autoguidance in only 80 epochs.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2116 - Flow Matching for Multimodal Distributions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Gaoxiang, Cole, Frank, Zhang, Sihang, Wan, Yuxiang, Lu, Yulong, Sun, Ju

