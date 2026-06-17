---
doc_type: short
full_text: sources/1542 - QD-PCQA - Quality-Aware Domain Adaptation for Point Cloud Quality Assessment.md
---

# 1542. QD-PCQA: Quality-Aware Domain Adaptation for Point Cloud Quality Assessment

**Source type:** CVPR 2026 accepted paper
**Paper title:** QD-PCQA: Quality-Aware Domain Adaptation for Point Cloud Quality Assessment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_QD-PCQA_Quality-Aware_Domain_Adaptation_for_Point_Cloud_Quality_Assessment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_QD-PCQA_Quality-Aware_Domain_Adaptation_for_Point_Cloud_Quality_Assessment_CVPR_2026_paper.pdf

## Abstract-backed summary

No-Reference Point Cloud Quality Assessment (NR-PCQA) still struggles with generalization, primarily
due to the scarcity of annotated point cloud datasets. Since the Human Visual System (HVS) drives
perceptual quality assessment independently of media types, prior knowledge on quality learned from
images can be repurposed for point clouds. This insight motivates adopting Unsupervised Domain
Adaptation (UDA) to transfer quality-relevant priors from labeled images to unlabeled point clouds.
However, existing UDA-based PCQA methods often overlook key characteristics of perceptual quality,
such as sensitivity to quality ranking and quality-aware feature alignment, thereby limiting their
effectiveness. To address these issues, we propose a novel Quality-aware Domain adaptation framework
for PCQA, termed QD-PCQA. The framework comprises two main components: i) a Rank-weighted
Conditional Alignment (RCA) strategy that aligns features under consistent quality levels and
adaptively emphasizes misranked samples to reinforce perceptual quality ranking awareness; and ii) a
Quality-guided Feature Augmentation (QFA) strategy, which includes quality-guided style mixup,
multi-layer extension, and dual-domain augmentation modules to augment perceptual feature alignment.
Extensive cross-domain experiments demonstrate that QD-PCQA significantly improves generalization in
NR-PCQA tasks.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/1542 - QD-PCQA - Quality-Aware Domain Adaptation for Point Cloud Quality Assessment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Guohua, Jin, Jian, Liu, Meiqin, Yao, Chao, Lin, Weisi

