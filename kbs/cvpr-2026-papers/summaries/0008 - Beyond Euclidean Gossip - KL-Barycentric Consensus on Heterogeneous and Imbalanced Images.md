---
doc_type: short
full_text: sources/0008 - Beyond Euclidean Gossip - KL-Barycentric Consensus on Heterogeneous and Imbalanced Images.md
---

# 0008. Beyond Euclidean Gossip: KL-Barycentric Consensus on Heterogeneous and Imbalanced Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Euclidean Gossip: KL-Barycentric Consensus on Heterogeneous and Imbalanced Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Beyond_Euclidean_Gossip_KL-Barycentric_Consensus_on_Heterogeneous_and_Imbalanced_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Beyond_Euclidean_Gossip_KL-Barycentric_Consensus_on_Heterogeneous_and_Imbalanced_Images_CVPR_2026_paper.pdf

## Abstract-backed summary

Fully decentralized deep learning removes global servers and ensures local data privacy. However,
Euclidean consensus, averaging weights, gradients or momentum, may degrade under the situations with
non-i.i.d. (non-independent and identically distributed) data and client size imbalance. We propose
a geometry-aware approach based on natural gradient variational inference. Clients communicate in
the expectation parameter space of an exponential family, where simple linear mixing yields a
forward Kullback--Leibler (KL) barycenter consensus. The aggregate is the model closest to all
client distributions, aligning updates across heterogeneous sites and mitigating distribution shift.
We further provide a lightweight decentralized Adam implementation where each client maintains a
diagonal Gaussian posterior and operates entirely in the expectation space for both optimization and
consensus. We prove convergence for convex losses on connected graphs. On CIFAR-100 and a medical
image segmentation benchmark, our method substantially outperforms Euclidean-space consensus
baselines under severe non-i.i.d. and client-imbalance cases, achieving around 20% accuracy gain on
CIFAR-100, while matching the communication budget and improving training stability. The code is
available at https://github.com/x-lu/Beyond-euclidean-gossip.

## Key concepts

- [[concepts/medical-image-segmentation|Medical Image Segmentation]]

## Source note

- [[sources/0008 - Beyond Euclidean Gossip - KL-Barycentric Consensus on Heterogeneous and Imbalanced Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Lu, Yin, Guosheng

