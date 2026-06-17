---
doc_type: short
full_text: sources/2514 - Fed-ADE - Adaptive Learning Rate for Federated Post-adaptation under Distribution Shift.md
---

# 2514. Fed-ADE: Adaptive Learning Rate for Federated Post-adaptation under Distribution Shift

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fed-ADE: Adaptive Learning Rate for Federated Post-adaptation under Distribution Shift
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_Fed-ADE_Adaptive_Learning_Rate_for_Federated_Post-adaptation_under_Distribution_Shift_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_Fed-ADE_Adaptive_Learning_Rate_for_Federated_Post-adaptation_under_Distribution_Shift_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated learning (FL) in post-deployment settings must adapt to non-stationary data streams across
heterogeneous clients without access to ground-truth labels. A major challenge is learning rate
selection under client-specific, time-varying distribution shifts, where fixed learning rates often
lead to underfitting or divergence. We propose Fed-ADE (Federated Adaptation with Distribution Shift
Estimation), an unsupervised federated adaptation framework that leverages lightweight estimators of
distribution dynamics. Specifically, Fed-ADE employs uncertainty dynamics estimation to capture
changes in predictive uncertainty and representation dynamics estimation to detect covariate-level
feature drift, combining them into a per-client, per-timestep adaptive learning rate. We provide
theoretical analyses showing that our dynamics estimation approximates the underlying distribution
shift and yields dynamic regret and convergence guarantees. Experiments on image and text benchmarks
under diverse distribution shifts (label, covariate, and concept) demonstrate consistent
improvements over strong baselines. These results highlight that distribution shift-aware adaptation
enables effective and robust federated post-adaptation under real-world non-stationarity.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/2514 - Fed-ADE - Adaptive Learning Rate for Federated Post-adaptation under Distribution Shift]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Heewon, Joe, Mugon, Kim, Miru, Im, Kyungjin, Kwon, Minhae

