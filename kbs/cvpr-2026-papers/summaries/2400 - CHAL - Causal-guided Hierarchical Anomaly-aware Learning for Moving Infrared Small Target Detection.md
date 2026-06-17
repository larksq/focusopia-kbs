---
doc_type: short
full_text: sources/2400 - CHAL - Causal-guided Hierarchical Anomaly-aware Learning for Moving Infrared Small Target Detection.md
---

# 2400. CHAL: Causal-guided Hierarchical Anomaly-aware Learning for Moving Infrared Small Target Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** CHAL: Causal-guided Hierarchical Anomaly-aware Learning for Moving Infrared Small Target Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Duan_CHAL_Causal-guided_Hierarchical_Anomaly-aware_Learning_for_Moving_Infrared_Small_Target_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Duan_CHAL_Causal-guided_Hierarchical_Anomaly-aware_Learning_for_Moving_Infrared_Small_Target_CVPR_2026_paper.pdf

## Abstract-backed summary

Infrared small target detection is one highly special category of object detection, faced with tiny
target imaging size and cluttered backgrounds. Currently, almost all existing methods are
target-centered, directly learning the target features from backgrounds. However, due to weak target
signals, they are often difficult in effectively capturing stable features. Sometimes, they cannot
even distinguish real targets from background confounders. To overcome these problems, from an
opposite perspective, we propose the first Causal-guided Hierarchical Anomaly-aware Learning (CHAL)
framework. Breaking through target-centered paradigm, it focuses on background learning, while the
targets are handled as the anomalies in backgrounds. In detail, to fulfill the goal, a
spatio-temporal neural field is designed to model the background evolution patterns from generative
perspective. Meanwhile, a hierarchical anomaly-aware learning is proposed to decompose anomaly
discovery. Furthermore, to block the spurious correlations often caused by background confounders,
and enhance true target causality, a causal-guiding mechanism is designed. The experiments on three
infrared datasets verify the effectiveness and superiority of our CHAL. Even in visible-light
scenarios, it still possesses obvious adaptivity. Source code will be open.

## Key concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/thermal-imaging|Thermal Imaging]]

## Source note

- [[sources/2400 - CHAL - Causal-guided Hierarchical Anomaly-aware Learning for Moving Infrared Small Target Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Duan, Weiwei, Ji, Luping, Lei, Shipeng, Zhu, Sicheng, Huang, Jianghong, Ye, Mao

