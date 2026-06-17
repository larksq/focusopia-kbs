---
doc_type: short
full_text: sources/0355 - TokenTrace - Multi-Concept Attribution through Watermarked Token Recovery.md
---

# 0355. TokenTrace: Multi-Concept Attribution through Watermarked Token Recovery

**Source type:** CVPR 2026 accepted paper
**Paper title:** TokenTrace: Multi-Concept Attribution through Watermarked Token Recovery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_TokenTrace_Multi-Concept_Attribution_through_Watermarked_Token_Recovery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_TokenTrace_Multi-Concept_Attribution_through_Watermarked_Token_Recovery_CVPR_2026_paper.pdf

## Abstract-backed summary

Generative AI models pose a significant challenge to intellectual property (IP), as they can
replicate unique artistic styles and concepts without attribution. While watermarking offers a
potential solution, existing methods often fail in complex scenarios where multiple concepts (e.g.,
an object and an artistic style) are composed within a single image. These methods struggle to
disentangle and attribute each concept individually. In this work, we introduce TokenTrace, a novel
proactive watermarking framework for robust, multi-concept attribution. Our method embeds secret
signatures into the semantic domain by simultaneously perturbing the text prompt embedding and the
initial latent noise that guide the diffusion model's generation process. For retrieval, we propose
a query-based TokenTrace module that takes the generated image and a textual query specifying which
concepts need to be retrieved (e.g., a specific object or style) as inputs. This query-based
mechanism allows the module to disentangle and independently verify the presence of multiple
concepts from a single generated image. Extensive experiments show that our method achieves
state-of-the-art performance on both single-concept (object and style) and multi-concept attribution
tasks, significantly outperforming existing baselines while maintaining high visual quality and
robustness to common transformations.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/generative-model-attribution|Generative Model Attribution]]
- [[concepts/watermarking|Watermarking]]

## Source note

- [[sources/0355 - TokenTrace - Multi-Concept Attribution through Watermarked Token Recovery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Li, Agarwal, Shruti, Collomosse, John, Xie, Pengtao, Asnani, Vishal

