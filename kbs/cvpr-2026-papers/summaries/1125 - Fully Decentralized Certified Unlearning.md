---
doc_type: short
full_text: sources/1125 - Fully Decentralized Certified Unlearning.md
---

# 1125. Fully Decentralized Certified Unlearning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fully Decentralized Certified Unlearning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lamri_Fully_Decentralized_Certified_Unlearning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lamri_Fully_Decentralized_Certified_Unlearning_CVPR_2026_paper.pdf

## Abstract-backed summary

Machine unlearning (MU) seeks to remove the influence of specified data from a trained model in
response to privacy requests or data poisoning. While certified unlearning has been analyzed in
centralized and server-orchestrated federated settings (via guarantees analogous to differential
privacy, DP), the decentralized setting--where peers communicate without a coordinator--remains
underexplored. We study certified unlearning in decentralized networks with fixed topologies and
propose \methodname, a random-walk procedure that performs one projected gradient ascent step on the
forget set at the unlearning client and a geometrically distributed number of projected descent
steps on the retained data elsewhere, combined with subsampled Gaussian noise and projection onto a
trust region around the original model. We provide (i) convergence guarantees in the convex case and
stationarity guarantees in the nonconvex case, (ii) (\varepsilon,\delta) network-unlearning
certificates on client views via subsampled Gaussian Renyi DP (RDP) with segment-level subsampling,
and (iii) deletion-capacity bounds that scale with the forget-to-local data ratio and quantify the
effect of decentralization (network mixing and randomized subsampling) on the privacy-utility
trade-off. Empirically, on image benchmarks, \methodname matches a given (\varepsilon,\delta) while
achieving higher test accuracy than decentralized DP baselines and reducing backdoor accuracy (ASR)
to the random-guessing baseline ((~ 10%)).

## Key concepts

- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]
- [[concepts/safety-alignment|Safety Alignment]]

## Source note

- [[sources/1125 - Fully Decentralized Certified Unlearning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lamri, Hithem, Maniatakos, Michail

