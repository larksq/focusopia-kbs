---
doc_type: short
full_text: sources/2517 - HierUQ - Hierarchical Uncertainty Quantification with Adaptive Granularity Reconciliation for Degraded Image Classification.md
---

# 2517. HierUQ: Hierarchical Uncertainty Quantification with Adaptive Granularity Reconciliation for Degraded Image Classification

**Source type:** CVPR 2026 accepted paper
**Paper title:** HierUQ: Hierarchical Uncertainty Quantification with Adaptive Granularity Reconciliation for Degraded Image Classification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chu_HierUQ_Hierarchical_Uncertainty_Quantification_with_Adaptive_Granularity_Reconciliation_for_Degraded_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chu_HierUQ_Hierarchical_Uncertainty_Quantification_with_Adaptive_Granularity_Reconciliation_for_Degraded_CVPR_2026_paper.pdf

## Abstract-backed summary

Hierarchical classification (HC) on degraded images presents challenges due to feature corruption,
unreliable confidence estimation, and fine-grained misclassification. Existing methods often
struggle to balance semantic consistency and adaptive decision paths under low-quality visual
conditions. To address this, we propose HierUQ, a unified framework that integrates uncertainty
quantification with adaptive granularity reconciliation. A Vision Transformer backbone extracts
global features, which are fused with semantic embeddings via bilinear and semantic-guided
cross-attentions. We develop a principled Hierarchical Uncertainty Quantification (HUQ) strategy
based on label smoothing and proper scoring rules. When confidence is insufficient, a
Confidence-Aware Path Adjustment (CAPA) mechanism adaptively rolls back predictions to higher-level
nodes, mitigating overclassification and error propagation, stabilizing the learning trajectory,
overcoming degradation-induced interference, and enhancing fine-grained classification accuracy. To
enhance learning, we introduce a self-paced joint optimization (MLJO) over multi-level objectives
with dynamic loss weighting. Experiments on degraded remote sensing and natural image benchmarks
show that HierUQ achieves state-of-the-art performance with strong robustness and adaptability.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/2517 - HierUQ - Hierarchical Uncertainty Quantification with Adaptive Granularity Reconciliation for Degraded Image Classification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chu, Yang, Yang, Xiaomeng, Deng, Keli, Qian, Yuntao

