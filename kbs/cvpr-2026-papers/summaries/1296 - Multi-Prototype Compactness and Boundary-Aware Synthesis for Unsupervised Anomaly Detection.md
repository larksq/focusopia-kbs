---
doc_type: short
full_text: sources/1296 - Multi-Prototype Compactness and Boundary-Aware Synthesis for Unsupervised Anomaly Detection.md
---

# 1296. Multi-Prototype Compactness and Boundary-Aware Synthesis for Unsupervised Anomaly Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multi-Prototype Compactness and Boundary-Aware Synthesis for Unsupervised Anomaly Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liao_Multi-Prototype_Compactness_and_Boundary-Aware_Synthesis_for_Unsupervised_Anomaly_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liao_Multi-Prototype_Compactness_and_Boundary-Aware_Synthesis_for_Unsupervised_Anomaly_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Unsupervised Anomaly Detection (UAD) is crucial for industrial quality control. Many existing
embedding-based methods adopt a single-prototype assumption and learn, for example, a compact
hypersphere to enclose all normal features. However, this strategy breaks down under intra-class
variance caused by changes in illumination, pose, or texture. To cover all diverse normal samples, a
single prototype may induce an overly loose decision boundary, making subtle anomalies hard to
detect. To overcome this limitation, we propose PGBL (Prototype-Guided Boundary Learning), a
framework that synergizes structured representation learning with targeted anomaly synthesis. First,
the Multi-Prototype Compact Constraint (MPCC) module models the normal feature distribution as a
mixture of multiple semantic prototypes, enabling tighter local representations for each normal
sub-pattern. Second, instead of blind anomaly synthesis, the Boundary-Aware Anomaly Synthesis (BAAS)
module generates pseudo-anomalies at the topological boundaries between MPCC clusters. Finally, a
Discriminative Boundary Refiner (DBR) learns to shape the final decision surface by separating
normal clusters from the synthesized anomalies. Extensive experiments on MVTec-AD, VisA and Real-IAD
show that PGBL consistently outperforms prior methods in both anomaly detection and localization.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/1296 - Multi-Prototype Compactness and Boundary-Aware Synthesis for Unsupervised Anomaly Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liao, Kailun, Yang, Jianfeng, Tao, Tao, Wu, Wenfei, Jiang, Jiaming, Xiao, Jinsheng

