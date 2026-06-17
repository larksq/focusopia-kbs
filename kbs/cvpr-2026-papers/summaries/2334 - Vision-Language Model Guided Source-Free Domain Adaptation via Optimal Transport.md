---
doc_type: short
full_text: sources/2334 - Vision-Language Model Guided Source-Free Domain Adaptation via Optimal Transport.md
---

# 2334. Vision-Language Model Guided Source-Free Domain Adaptation via Optimal Transport

**Source type:** CVPR 2026 accepted paper
**Paper title:** Vision-Language Model Guided Source-Free Domain Adaptation via Optimal Transport
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_Vision-Language_Model_Guided_Source-Free_Domain_Adaptation_via_Optimal_Transport_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_Vision-Language_Model_Guided_Source-Free_Domain_Adaptation_via_Optimal_Transport_CVPR_2026_paper.pdf

## Abstract-backed summary

Unsupervised domain adaptation transfers knowledge from a labeled source domain to an unlabeled
target domain. When source data cannot be accessed, source-free domain adaptation (SFDA) becomes a
practical alternative. However, existing SFDA methods mainly rely on pseudo-label based
self-training, which often accumulates noise and bias under large domain gaps. We propose VSFOT, a
framework that leverages a pretrained Vision-Language Model (VLM) to guide optimal transport (OT)
alignment between target features and source prototypes. Instead of relying on unreliable
pseudo-labels, VSFOT employs VLM-derived semantic priors and an OT-based matching strategy to
achieve stable and reliable adaptation. To further enhance domain alignment, VSFOT incorporates a
bidirectional distillation mechanism in which the model learns semantic consistency from the VLM,
while the VLM is refined using task-specific cues from the model. These two stages alternate during
training. By combining the generalization ability of the VLM with the discriminative power of the
task model, VSFOT achieves robust, source-free adaptation and consistently outperforms existing SFDA
methods on four benchmark datasets. The code is available.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2334 - Vision-Language Model Guided Source-Free Domain Adaptation via Optimal Transport]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Shuo, Tang, Xu, Ma, Jingjing, Zhang, Xiangrong

