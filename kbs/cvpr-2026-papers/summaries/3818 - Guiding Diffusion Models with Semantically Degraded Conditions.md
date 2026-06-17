---
doc_type: short
full_text: sources/3818 - Guiding Diffusion Models with Semantically Degraded Conditions.md
---

# 3818. Guiding Diffusion Models with Semantically Degraded Conditions

**Source type:** CVPR 2026 accepted paper
**Paper title:** Guiding Diffusion Models with Semantically Degraded Conditions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_Guiding_Diffusion_Models_with_Semantically_Degraded_Conditions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_Guiding_Diffusion_Models_with_Semantically_Degraded_Conditions_CVPR_2026_paper.pdf

## Abstract-backed summary

Classifier-Free Guidance (CFG) is a cornerstone of modern text-to-image models, yet its reliance on
a semantically vacuous null prompt generates a guidance signal prone to geometric entanglement. This
is a key factor limiting its precision, leading to well-documented failures in complex compositional
tasks. We propose Condition-Degradation Guidance (CDG), a novel paradigm that replaces the null
prompt with a strategically degraded condition, c_deg. This reframes guidance from a coarse "good
vs. null" contrast to a more refined "good vs. almost good" discrimination, thereby compelling the
model to capture fine-grained semantic distinctions. We find that tokens in transformer text
encoders split into two functional roles: content tokens encoding object semantics, and
context-aggregating tokens capturing global context. By selectively degrading only the former, CDG
constructs c_deg without external models or training. Validated across diverse architectures
including Stable Diffusion 3, FLUX, and Qwen-Image, CDG markedly improves compositional accuracy and
text-image alignment. As a lightweight, plug-and-play module, it achieves this with negligible
computational overhead. Our work challenges the reliance on static, information-sparse negative
samples and establishes a new principle for diffusion guidance: the construction of adaptive,
semantically aware negative samples is critical to achieving precise semantic control. Code is
available at https://github.com/Ming-321/Classifier-Degradation-Guidance.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3818 - Guiding Diffusion Models with Semantically Degraded Conditions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Shilong, Zhang, Yuming, Wang, Hongxia

