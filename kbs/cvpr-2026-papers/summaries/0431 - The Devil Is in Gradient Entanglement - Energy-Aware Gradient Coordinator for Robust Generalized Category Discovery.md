---
doc_type: short
full_text: sources/0431 - The Devil Is in Gradient Entanglement - Energy-Aware Gradient Coordinator for Robust Generalized Category Discovery.md
---

# 0431. The Devil Is in Gradient Entanglement: Energy-Aware Gradient Coordinator for Robust Generalized Category Discovery

**Source type:** CVPR 2026 accepted paper
**Paper title:** The Devil Is in Gradient Entanglement: Energy-Aware Gradient Coordinator for Robust Generalized Category Discovery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_The_Devil_Is_in_Gradient_Entanglement_Energy-Aware_Gradient_Coordinator_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_The_Devil_Is_in_Gradient_Entanglement_Energy-Aware_Gradient_Coordinator_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Generalized Category Discovery (GCD) leverages labeled data to categorize unlabeled samples from
known or unknown classes. Most previous methods jointly optimize supervised and unsupervised
objectives and achieve promising results. However, inherent optimization interference still limits
their ability to improve further. Through quantitative analysis, we identify a key issue, i.e.,
gradient entanglement, which 1) distorts supervised gradients and weakens discrimination among known
classes, and 2) induces representation-subspace overlap between known and novel classes, reducing
the separability of novel categories. To address this issue, we propose the Energy-Aware Gradient
Coordinator (EAGC), a plug-and-play gradient-level module that explicitly regulates the optimization
process. EAGC comprises two components: Anchor-based Gradient Alignment (AGA) and Energy-aware
Elastic Projection (EEP). AGA introduces a reference model to anchor the gradient directions of
labeled samples, preserving the discriminative structure of known classes against the interference
of unlabeled gradients. EEP softly projects unlabeled gradients onto the complement of the
known-class subspace and derives an energy-based coefficient to adaptively scale the projection for
each unlabeled sample according to its degree of alignment with the known subspace, thereby reducing
subspace overlap without suppressing unlabeled samples that likely belong to known classes.
Experiments show that EAGC consistently boosts existing methods and establishes new state-of-the-art
results. Code is available at https://haiyangzheng.github.io/EAGC.

## Key concepts

- [[concepts/generalized-category-discovery|Generalized Category Discovery]]
- [[concepts/open-world-learning|Open-World Learning]]
- [[concepts/open-world-recognition|Open-World Recognition]]

## Source note

- [[sources/0431 - The Devil Is in Gradient Entanglement - Energy-Aware Gradient Coordinator for Robust Generalized Category Discovery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Haiyang, Pu, Nan, Cai, Yaqi, Long, Teng, Li, Wenjing, Sebe, Nicu, Zhong, Zhun

