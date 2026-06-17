---
doc_type: short
full_text: sources/3291 - Text-Phase Synergy Network with Dual Priors for Unsupervised Cross-Domain Image Retrieval.md
---

# 3291. Text-Phase Synergy Network with Dual Priors for Unsupervised Cross-Domain Image Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** Text-Phase Synergy Network with Dual Priors for Unsupervised Cross-Domain Image Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Text-Phase_Synergy_Network_with_Dual_Priors_for_Unsupervised_Cross-Domain_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Text-Phase_Synergy_Network_with_Dual_Priors_for_Unsupervised_Cross-Domain_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper studies unsupervised cross-domain image retrieval (UCDIR), which aims to retrieve images
of the same category across different domains without relying on labeled data. Existing methods
typically utilize pseudo-labels, derived from clustering algorithms, as supervisory signals for
intra-domain representation learning and cross-domain feature alignment. However, these discrete
pseudo-labels often fail to provide accurate and comprehensive semantic guidance. Moreover, the
alignment process frequently overlooks the entanglement between domain-specific and semantic
information, leading to semantic degradation in the learned representations and ultimately impairing
retrieval performance. This paper addresses the limitations by proposing a Text-Phase Synergy
Network with Dual Priors (TPSNet). Specifically, we first employ CLIP to generate a set of
class-specific prompts per domain, termed as domain prompt, serving as a text prior that offers more
precise semantic supervision. In parallel, we further introduce a phase prior, represented by
domain-invariant phase features, which is integrated into the original image representations to
bridge the domain distribution gaps while preserving semantic integrity. Leveraging the synergy of
these dual priors, TPSNet significantly outperforms state-of-the-art methods on UCDIR benchmarks.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/3291 - Text-Phase Synergy Network with Dual Priors for Unsupervised Cross-Domain Image Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Jing, Xue, Hui, Zhu, Shipeng, Fang, Pengfei

