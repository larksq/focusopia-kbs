---
doc_type: short
full_text: sources/1053 - It Takes Two - A Duet of Periodicity and Directionality for Burst Flicker Removal.md
---

# 1053. It Takes Two: A Duet of Periodicity and Directionality for Burst Flicker Removal

**Source type:** CVPR 2026 accepted paper
**Paper title:** It Takes Two: A Duet of Periodicity and Directionality for Burst Flicker Removal
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qu_It_Takes_Two_A_Duet_of_Periodicity_and_Directionality_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qu_It_Takes_Two_A_Duet_of_Periodicity_and_Directionality_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Flicker artifacts, arising from unstable illumination and row-wise exposure inconsistencies, pose a
significant challenge in short-exposure photography, severely degrading image quality. Unlike
typical artifacts, e.g., noise and low-light, flicker is a structured degradation with specific
spatial-temporal patterns, which are not accounted for in current generic restoration frameworks,
leading to suboptimal flicker suppression and ghosting artifacts. In this work, we reveal that
flicker artifacts exhibit two intrinsic characteristics, periodicity and directionality, and propose
Flickerformer, a transformer-based architecture that effectively removes flicker without introducing
ghosting. Specifically, Flickerformer comprises three key components: a phase-based fusion module
(PFM), an autocorrelation feed-forward network (AFFN), and a wavelet-based directional attention
module (WDAM). Based on the periodicity, PFM performs inter-frame phase correlation to adaptively
aggregate burst features, while AFFN exploits intra-frame structural regularities through
autocorrelation, jointly enhancing the network's ability to perceive spatially recurring patterns.
Moreover, motivated by the directionality of flicker artifacts, WDAM leverages high-frequency
variations in the wavelet domain to guide the restoration of low-frequency dark regions, yielding
precise localization of flicker artifacts. Extensive experiments demonstrate that Flickerformer
outperforms state-of-the-art approaches in both quantitative metrics and visual quality. The source
code is available at https://github.com/qulishen/Flickerformer.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/1053 - It Takes Two - A Duet of Periodicity and Directionality for Burst Flicker Removal]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qu, Lishen, Zhou, Shihao, Liang, Jie, Zeng, Hui, Zhang, Lei, Yang, Jufeng

