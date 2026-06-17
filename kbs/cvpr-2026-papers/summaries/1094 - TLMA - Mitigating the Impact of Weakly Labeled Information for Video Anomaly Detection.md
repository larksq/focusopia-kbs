---
doc_type: short
full_text: sources/1094 - TLMA - Mitigating the Impact of Weakly Labeled Information for Video Anomaly Detection.md
---

# 1094. TLMA: Mitigating the Impact of Weakly Labeled Information for Video Anomaly Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** TLMA: Mitigating the Impact of Weakly Labeled Information for Video Anomaly Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_TLMA_Mitigating_the_Impact_of_Weakly_Labeled_Information_for_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_TLMA_Mitigating_the_Impact_of_Weakly_Labeled_Information_for_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Weakly Supervised Video Anomaly Detection (WSVAD) aims to localize abnormal segments using only
video-level labels during training.Although the paradigm significantly reduces annotation costs, the
coarse-grained labels fail to precisely describe the full videos, resulting in the introduction of
substantial Weakly Labeled Information (WLI) during training. The presence of WLI makes it difficult
for the model to accurately learn the boundary between normal and abnormal behaviors, leading to
misclassifications and compromising the precision of anomaly localization.To tackle the challenges
posed by WLI, we propose a triplet learning strategy that selects hard segments from normal videos
as anchors. By combining contrastive learning with Multiple Instance Learning (MIL) strategy, we
increase the projection distance between abnormal segments and anchor samples, to reduce the
interference of WLI in anomaly detection.Moreover, considering that anomalies typically occur in
dynamic foreground regions, we further design a motion-aware feature enhancement module that
extracts dynamic areas within each video segment to emphasize the representation of critical
features.This not only improves the accuracy of anchors in triplets, but also enhances the
discriminative power of instance features in MIL. Extensive experiments on UCF-Crime, XD-Violence,
and MSAD datasets demonstrate the effectiveness of our approach.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/video-anomaly-detection|Video Anomaly Detection]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/1094 - TLMA - Mitigating the Impact of Weakly Labeled Information for Video Anomaly Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Rong, Wang, Runqi, Zhang, Yingjun, Tao, Tao, Li, Xiaomeng, Jing, Liping

