---
doc_type: short
full_text: sources/1920 - High Resolution Neural Video Coding with Bi-directional Confidence-Guided Reference Information Modeling.md
---

# 1920. High Resolution Neural Video Coding with Bi-directional Confidence-Guided Reference Information Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** High Resolution Neural Video Coding with Bi-directional Confidence-Guided Reference Information Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_High_Resolution_Neural_Video_Coding_with_Bi-directional_Confidence-Guided_Reference_Information_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_High_Resolution_Neural_Video_Coding_with_Bi-directional_Confidence-Guided_Reference_Information_CVPR_2026_paper.pdf

## Abstract-backed summary

Exploiting bi-directional context prediction has long been recognized as a key direction for
improving compression efficiency in neural video coding. However, existing neural B-frame codecs
still exhibit limited performance gains, particularly in high-resolution videos with large motion,
where optical flow estimation becomes unreliable and balanced prediction fusion introduces
distortions. To address these challenges, we present the first High-Resolution bi-directional neural
video coding method, termed as HR-NVC, which non-uniformly integrates confidence-guided predictive
cues from both temporal directions to achieve more reliable and efficient compression. Specifically,
we propose Spatio-Temporal Anchored Motion Estimation, which introduces virtual anchor frames and
low-resolution priors to significantly improve estimation robustness under large displacements. We
further design a Hierarchical Motion Representation that converges multi-scale motion with temporal
references, enabling compact and adaptive modeling of motion reliability across resolutions.
Finally, a Bi-Contextual Asymmetric Harmonization module performs confidence-guided fusion of
bidirectional references, effectively suppressing unreliable contexts and restoring structural
consistency near occlusion and scene transition regions. Notably, our model is the first
end-to-end-optimized video codec evaluated on 4K-resolution videos, establishing a new benchmark for
higher-resolution NVC and achieving state-of-the-art performance among neural B-frame codecs.

## Key concepts

- [[concepts/neural-compression|Neural Compression]]
- [[concepts/neural-video-compression|Neural Video Compression]]
- [[concepts/scene-flow-estimation|Scene Flow Estimation]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/1920 - High Resolution Neural Video Coding with Bi-directional Confidence-Guided Reference Information Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ye, Feng, Zhang, Kai, Zhang, Li, Jia, Chuanmin

