---
doc_type: short
full_text: sources/3771 - Hunting Normality from Query Sample via Residual Learning for Generalist Anomaly Detection.md
---

# 3771. Hunting Normality from Query Sample via Residual Learning for Generalist Anomaly Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hunting Normality from Query Sample via Residual Learning for Generalist Anomaly Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Hunting_Normality_from_Query_Sample_via_Residual_Learning_for_Generalist_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Hunting_Normality_from_Query_Sample_via_Residual_Learning_for_Generalist_CVPR_2026_paper.pdf

## Abstract-backed summary

Generalist Anomaly Detection (GAD) seeks to overcome the domain-specific limitations of traditional
anomaly detection by training a unified model that can generalize to unseen classes. A promising GAD
strategy involves using residual features to create a class-invariant space. However, existing
methods that directly model the distribution of residuals face unpredictable risks: there is
inconsistency between residual and instance features, i.e., subtle defects may yield small residuals
(false negatives), or normal feature residuals could be large due to the diversity of normality
(false positives). To address these limitations, we propose a novel residual-based learning
framework that re-purposes residuals as a guide to learn instance-level normality, rather than
modeling their distribution directly. Our framework features two new attention-based modules:
Residual Feature Learning (RFL), which uses learnable proxies to capture diverse patterns from the
residual features, and Normality Learning from Support (NLS), which leverages these residual proxies
to aggregate query-related normality proxies from the support instance features. These dynamically
generated normality proxies are then used to hunt for normality within the query patch features,
enabling accurate anomaly localization. Extensive experiments on GAD benchmarks demonstrate the
effectiveness of our method. Code is available at HNQ-GAD.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/3771 - Hunting Normality from Query Sample via Residual Learning for Generalist Anomaly Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xiaolei, Wang, Yuexin, Dai, Tianhong, Bai, Huihui, Zhao, Yao, Xiao, Jimin

