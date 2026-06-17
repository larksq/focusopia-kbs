---
doc_type: short
full_text: sources/3667 - Beyond Tie Points - Satellite Image Block Adjustment based on Dense Feature Consistency.md
---

# 3667. Beyond Tie Points: Satellite Image Block Adjustment based on Dense Feature Consistency

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Tie Points: Satellite Image Block Adjustment based on Dense Feature Consistency
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Beyond_Tie_Points_Satellite_Image_Block_Adjustment_based_on_Dense_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Beyond_Tie_Points_Satellite_Image_Block_Adjustment_based_on_Dense_CVPR_2026_paper.pdf

## Abstract-backed summary

Owing to the weak stereo geometry of satellite images, Planar Block Adjustment (PBA) is a
predominant technique for correcting geometric distortions in satellite images, which treats
elevation as a known constraint and primarily optimizes planar coordinates. Existing PBA methods
mainly rely on explicit tie points, suffering from parallax caused by inaccurate elevation (e.g.,
near high buildings) and irreversible error accumulation, which severely degrades adjustment
accuracy. In this paper, a "Beyond Tie Points" paradigm for satellite image adjustment is proposed.
A pretrained feature extractor is employed to extract robust dense features and a parallax-aware
confidence map from each image. A gridded coarse-to-fine optimization framework then directly solves
for the adjustment parameters basing on confidence-weighted feature consistency. Experiments
conducted on multiview satellite image datasets covering Beijing, Guangzhou and San Jose demonstrate
that the proposed method is significantly superior to traditional approaches in both accuracy and
robustness, reducing the average error by up to 75.43% compared to traditional PBA.

## Key concepts

- [[concepts/geospatial-understanding|Geospatial Understanding]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/3667 - Beyond Tie Points - Satellite Image Block Adjustment based on Dense Feature Consistency]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yi, Wan, Yi, Yu, Lei, Xia, Panwang, Wu, Qiong, Pei, Yingying, Huang, Xuejun, Zhang, Junjian, Cai, Xiangyuan, Hu, Hongwei, Zhang, Yongjun

