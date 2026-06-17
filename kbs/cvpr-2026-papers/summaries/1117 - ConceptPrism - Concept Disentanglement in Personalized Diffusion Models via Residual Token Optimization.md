---
doc_type: short
full_text: sources/1117 - ConceptPrism - Concept Disentanglement in Personalized Diffusion Models via Residual Token Optimization.md
---

# 1117. ConceptPrism: Concept Disentanglement in Personalized Diffusion Models via Residual Token Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** ConceptPrism: Concept Disentanglement in Personalized Diffusion Models via Residual Token Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_ConceptPrism_Concept_Disentanglement_in_Personalized_Diffusion_Models_via_Residual_Token_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_ConceptPrism_Concept_Disentanglement_in_Personalized_Diffusion_Models_via_Residual_Token_CVPR_2026_paper.pdf

## Abstract-backed summary

Personalized text-to-image (T2I) generation has emerged as a key application for creating
user-specific concepts from a few reference images. The core challenge is concept disentanglement:
separating the target concept from irrelevant residual information. Lacking such disentanglement,
capturing high-fidelity features often incorporates undesired attributes that conflict with user
prompts, compromising the trade-off between concept fidelity and text alignment. While existing
methods rely on manual guidance, they often fail to represent intricate visual details and lack
scalability. We introduce ConceptPrism, a framework that extracts shared features exclusively
through cross-image comparison without external information. We jointly optimize a target token and
image-wise residual tokens via reconstruction and exclusion losses. By suppressing shared
information in residual tokens, the exclusion loss creates an information vacuum that forces the
target token to capture the common concept. Extensive evaluations demonstrate that ConceptPrism
achieves accurate concept disentanglement and significantly improves overall performance across
diverse and complex visual concepts.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1117 - ConceptPrism - Concept Disentanglement in Personalized Diffusion Models via Residual Token Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Minseo, Kwon, Minchan, Lee, Dongyeun, Jeon, Yunho, Kim, Junmo

