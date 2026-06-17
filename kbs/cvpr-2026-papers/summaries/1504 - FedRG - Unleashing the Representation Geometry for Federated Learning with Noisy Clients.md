---
doc_type: short
full_text: sources/1504 - FedRG - Unleashing the Representation Geometry for Federated Learning with Noisy Clients.md
---

# 1504. FedRG: Unleashing the Representation Geometry for Federated Learning with Noisy Clients

**Source type:** CVPR 2026 accepted paper
**Paper title:** FedRG: Unleashing the Representation Geometry for Federated Learning with Noisy Clients
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wen_FedRG_Unleashing_the_Representation_Geometry_for_Federated_Learning_with_Noisy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wen_FedRG_Unleashing_the_Representation_Geometry_for_Federated_Learning_with_Noisy_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated learning (FL) suffers from performance degradation due to the inevitable presence of noisy
annotations in distributed scenarios. Existing approaches have advanced in distinguishing noisy
samples from the dataset for label correction by leveraging loss values. However, noisy samples
recognition relying on scalar loss lacks reliability for FL under heterogeneous scenarios. In this
paper, we rethink this paradigm from a representation perspective and propose FedRG(**Fed**erated
under **R**epresentation **G**emometry), which follows **"the principle of "representation geometry
priority"** to recognize noisy labels. Firstly, FedRG creates label-agnostic spherical
representations by using self-supervision. It then iteratively fits a spherical von Mises-Fisher
(vMF) mixture model to this geometry to capture semantic clusters. This geometric evidence is
integrated with a semantic-label soft mapping mechanism to derive a distribution divergence between
the label-free and annotated label-conditioned feature space, which robustly identifies noisy
samples and updates the semantic-label mappings with the newly separated clean dataset. Lastly, we
employ an additional personalized noise absorption matrix on noisy labels to achieve robust
optimization. Extensive experimental results demonstrate that FedRG outperforms state-of-the-art
methods for FL with data heterogeneity under diverse noisy clients scenarios.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/1504 - FedRG - Unleashing the Representation Geometry for Federated Learning with Noisy Clients]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wen, Tian, Yang, Zhiqin, Zhang, Yonggang, Jiang, Xuefeng, Peng, Hao, Wang, Yuwei, Han, Bo

