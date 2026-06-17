---
doc_type: short
full_text: sources/1002 - Towards Uncertainty-aware Unsupervised Domain Adaptation for Videos and Time-Series with Causal Optimal Transport.md
---

# 1002. Towards Uncertainty-aware Unsupervised Domain Adaptation for Videos and Time-Series with Causal Optimal Transport

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Uncertainty-aware Unsupervised Domain Adaptation for Videos and Time-Series with Causal Optimal Transport
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mishra_Towards_Uncertainty-aware_Unsupervised_Domain_Adaptation_for_Videos_and_Time-Series_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mishra_Towards_Uncertainty-aware_Unsupervised_Domain_Adaptation_for_Videos_and_Time-Series_with_CVPR_2026_paper.pdf

## Abstract-backed summary

Unsupervised domain adaptation (UDA) for videos and 1D time-series data faces significant challenges
due to domain shifts in terms of both temporal dynamics and feature distributions. Existing UDA
approaches for time-series data often address temporal alignment and uncertainty mitigation as
separate objectives, leading to unstable training, noisy pseudo-labels, and incomplete feature
transfer. This disjoint treatment fails to capture inter-channel causal dependencies and also
overlooks the impact of prediction uncertainty on adaptation quality. This limits the
transferability of learned representations and results in suboptimal adaptation. To address the
aforementioned limitations, we propose a novel UDA framework, named Causally-Regularized Optimal
Transport (in short Causal-OT), that preserves domain-invariant causal mechanisms by embedding
causal graph regularization into robust OT alignment process. First we estimate inter-channel causal
graphs in both source and target domains and learn a transport plan that not only aligns feature
distributions but also improves interpretability and minimizes the discrepancy between causal
structures of the Granger graphs. However, pseudo-labeling may still prone to error propagation
allowing incorrect target predictions during self-training, degrading the model stability and
transfer quality across domains. To mitigate this, we further introduce a causality-aware
pseudo-labeling strategy that selects high-confidence target samples based on both entropy and
structural consistency with the causal graph of the source domain. This enhances robustness against
pseudo-label noise.Extensive experiments on six time-series benchmarks achieving 4.5% gain in
accuracy and a 3.8% improvement in F1-score. We conduct experiments on four benchmark video datasets
that achieve a 2.5% gain in accuracy.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/1002 - Towards Uncertainty-aware Unsupervised Domain Adaptation for Videos and Time-Series with Causal Optimal Transport]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mishra, Khushboo, Trivedi, Varun, Dutta, Tanima

