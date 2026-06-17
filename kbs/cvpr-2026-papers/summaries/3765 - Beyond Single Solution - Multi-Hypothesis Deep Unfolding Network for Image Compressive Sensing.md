---
doc_type: short
full_text: sources/3765 - Beyond Single Solution - Multi-Hypothesis Deep Unfolding Network for Image Compressive Sensing.md
---

# 3765. Beyond Single Solution: Multi-Hypothesis Deep Unfolding Network for Image Compressive Sensing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Single Solution: Multi-Hypothesis Deep Unfolding Network for Image Compressive Sensing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cui_Beyond_Single_Solution_Multi-Hypothesis_Deep_Unfolding_Network_for_Image_Compressive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cui_Beyond_Single_Solution_Multi-Hypothesis_Deep_Unfolding_Network_for_Image_Compressive_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent deep unfolding networks (DUNs) have advanced Compressive Sensing (CS) by effectively
integrating iterative optimization with deep learning architectures. However, most CS approaches
predominantly confine their inference to a single solution space, neglecting the inherent
ill-posedness of CS problems that intrinsically permits multiple plausible candidate hypotheses. In
this paper, a novel Multi-Hypothesis Collaborative Deep Unfolding CS Network (MHC-DUN) is proposed,
which explicitly models and leverages multiple hypotheses by jointly optimizing across diverse
solution spaces. Specifically, following the Proximal Gradient Descent algorithm, MHC-DUN jointly
performs gradient descent and proximal mapping within this multi-hypothesis paradigm. i) For
gradient descent, a well-designed AlphaNet is introduced to dynamically predict spatially varying
step sizes for all hypotheses, enabling collaborative gradient updates across multiple solutions.
ii) For proximal operator, a sophisticated multi-hypothesis collaborative proximal mapping module is
designed, which leverages both intra-hypothesis and inter-hypothesis correlation priors to jointly
refine multiple solutions. To enable end-to-end training, a novel composite loss function is
designed, which balances measurement fidelity, hypothesis diversity, and reconstruction accuracy,
encouraging exploration of complementary solutions while maintaining reconstruction fidelity.
Experimental results reveal that the proposed CS method outperforms existing CS networks.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/slam|SLAM]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/3765 - Beyond Single Solution - Multi-Hypothesis Deep Unfolding Network for Image Compressive Sensing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cui, Wenxue, Li, Hualin, Qin, Yuhang, Xu, Yifu, Fan, Xiaopeng, Zhao, Debin

