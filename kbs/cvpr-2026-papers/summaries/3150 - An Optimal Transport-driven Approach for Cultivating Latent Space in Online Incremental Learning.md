---
doc_type: short
full_text: sources/3150 - An Optimal Transport-driven Approach for Cultivating Latent Space in Online Incremental Learning.md
---

# 3150. An Optimal Transport-driven Approach for Cultivating Latent Space in Online Incremental Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** An Optimal Transport-driven Approach for Cultivating Latent Space in Online Incremental Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tran_An_Optimal_Transport-driven_Approach_for_Cultivating_Latent_Space_in_Online_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tran_An_Optimal_Transport-driven_Approach_for_Cultivating_Latent_Space_in_Online_CVPR_2026_paper.pdf

## Abstract-backed summary

In online incremental learning, data continuously arrives with substantial shifts in distribution,
creating a significant challenge since previous samples cannot be revisited. Prior research has
typically relied on either a single adaptive centroid or fixed multiple centroids to represent each
class in the latent space. However, such methods struggle when class data streams are inherently
multimodal and require continual centroid updates. To overcome this, we introduce an online Mixture
Model learning framework grounded in Optimal Transport theory (MMOT), where centroids evolve
incrementally with new data. This approach offers two main advantages: (i) it provides a more
precise characterization of complex data streams, and (ii) it enables improved class similarity
estimation for unseen samples during inference through MMOT-derived centroids. Furthermore, to
strengthen representation learning and mitigate catastrophic forgetting, we design a Dynamic
Preservation strategy that regulates the latent space and maintains class separability over time.
Experimental evaluations on benchmark datasets confirm the superior effectiveness of our proposed
method.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/flow-matching|Flow Matching]]

## Source note

- [[sources/3150 - An Optimal Transport-driven Approach for Cultivating Latent Space in Online Incremental Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tran, Quyen, Nguyen, Hai, Dao, Quan, Phan, Hoang, Van, Linh, Than, Khoat, Phung, Dinh, Metaxas, Dimitris, Le, Trung

