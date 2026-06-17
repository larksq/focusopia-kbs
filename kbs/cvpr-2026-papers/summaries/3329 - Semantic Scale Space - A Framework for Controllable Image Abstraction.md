---
doc_type: short
full_text: sources/3329 - Semantic Scale Space - A Framework for Controllable Image Abstraction.md
---

# 3329. Semantic Scale Space: A Framework for Controllable Image Abstraction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Semantic Scale Space: A Framework for Controllable Image Abstraction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mishiba_Semantic_Scale_Space_A_Framework_for_Controllable_Image_Abstraction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mishiba_Semantic_Scale_Space_A_Framework_for_Controllable_Image_Abstraction_CVPR_2026_paper.pdf

## Abstract-backed summary

Image abstraction, a fundamental component of non-photorealistic rendering (NPR), aims to simplify
photographs into stylized depictions while preserving perceptually important structures. A central
difficulty is selectivity: removing fine textures while preserving semantically meaningful
boundaries. Existing approaches often expose only a few entangled controls, so the amount of
smoothing and the set of preserved structures cannot be adjusted in a clear and intuitive manner. We
propose the Semantic Scale Space (SSS), a two-dimensional abstraction framework parameterized by
smoothing strength and semantic granularity. SSS externalizes the stopping set by using a
controllable semantic boundary detector to specify which structures act as barriers to smoothing,
independently of how far simplification proceeds within homogeneous regions. We further introduce
Adaptive Granularity Scheduling Smoothing (AGSS), a concrete traversal policy in this space that
combines a donor-gated diffusion operator with a fine-to-coarse granularity schedule. To evaluate
selectivity fairly, we also introduce an effect-matched protocol based on a Region Homogeneity
Index, which compares methods under matched smoothing levels. On the SBD benchmark, AGSS achieves
higher boundary preservation and lower geometric drift than strong baselines at the same degree of
smoothing. On DIV2K, a user study further shows that downstream NPR results built on AGSS-based
abstractions are consistently preferred. These results demonstrate that SSS and AGSS provide a
practical framework and method for controllable image abstraction in modern creative applications.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3329 - Semantic Scale Space - A Framework for Controllable Image Abstraction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mishiba, Kazu

