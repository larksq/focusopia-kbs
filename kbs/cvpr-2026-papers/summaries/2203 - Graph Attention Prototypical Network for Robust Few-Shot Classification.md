---
doc_type: short
full_text: sources/2203 - Graph Attention Prototypical Network for Robust Few-Shot Classification.md
---

# 2203. Graph Attention Prototypical Network for Robust Few-Shot Classification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Graph Attention Prototypical Network for Robust Few-Shot Classification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Graph_Attention_Prototypical_Network_for_Robust_Few-Shot_Classification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Graph_Attention_Prototypical_Network_for_Robust_Few-Shot_Classification_CVPR_2026_paper.pdf

## Abstract-backed summary

Few-shot learning has attracted extensive attention, with metric-based approaches such as
Prototypical Networks establishing strong baselines. These methods construct class prototypes from
support samples and classify query samples via distance metrics, but their performance is highly
sensitive to label noise. To tackle this challenge, we propose a novel Graph Attention Prototypical
Network (GAPNet) for robust few-shot classification. GAPNet first extracts local and global features
via a classic CNN backbone and a group attention broad learning module, respectively. To mitigate
the impact of label noise, the intra-class and inter-class relationships between support and query
samples are explicitly modeled via a pseudo-label guided graph constructor, and then processed by an
edge-aware graph attention module to capture topological correlations. Furthermore, an adaptive
noise-robust prototype generator is introduced to dynamically suppress the contributions of noisy
samples, substantially improving the reliability of class prototypes. Extensive experiments
demonstrate the effectiveness and robustness of GAPNet to label noise. Compared to state-of-the-art
approaches, GAPNet improves accuracy in the 5-way 5-shot setting by 3% ~ 8% on three general image
benchmarks and one fine-grained classification dataset.

## Key concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]

## Source note

- [[sources/2203 - Graph Attention Prototypical Network for Robust Few-Shot Classification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Tingyun, Liu, Licheng, Zhang, Qibin, Feng, Qiying, Chen, C. L. Philip

