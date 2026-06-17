---
doc_type: source
venue: CVPR 2026
paper_index: 812
---

# 0812. All in One: Unifying Deepfake Detection, Tampering Localization, and Source Tracing with a Robust Landmark-Identity Watermark

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_All_in_One_Unifying_Deepfake_Detection_Tampering_Localization_and_Source_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_All_in_One_Unifying_Deepfake_Detection_Tampering_Localization_and_Source_CVPR_2026_paper.pdf
- Authors: Wu, Junjiang, Wang, Liejun, Guo, Zhiqing
- Local PDF: not downloaded

## Linked summary

- [[summaries/0812 - All in One - Unifying Deepfake Detection, Tampering Localization, and Source Tracing with a Robust Landmark-Identity Watermark]]

## Concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/deepfake-detection|Deepfake Detection]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]

## Abstract

With the rapid advancement of deepfake technology, malicious face manipulations pose a significant
threat to personal privacy and social security. However, existing proactive forensics methods
typically treat deepfake detection, tampering localization, and source tracing as independent tasks,
lacking a unified framework to address them jointly. To bridge this gap, we propose a unified
proactive forensics framework that jointly addresses these three core tasks. Our core framework
adopts an innovative 152-dimensional landmark-identity watermark termed LIDMark, which structurally
interweaves facial landmarks with a unique source identifier. To robustly extract the LIDMark, we
design a novel Factorized-Head Decoder (FHD). Its architecture factorizes the shared backbone
features into two specialized heads (i.e., regression and classification), robustly reconstructing
the embedded landmarks and identifier, respectively, even when subjected to severe distortion or
tampering. This design realizes an "all-in-one" trifunctional forensic solution: the regression head
underlies an "intrinsic-extrinsic" consistency check for detection and localization, while the
classification head robustly decodes the source identifier for tracing. Extensive experiments show
that the proposed LIDMark framework provides a unified, robust, and imperceptible solution for the
detection, localization, and tracing of deepfake content. The code is available at
https://github.com/vpsg-research/LIDMark.

