---
doc_type: source
venue: CVPR 2026
paper_index: 3975
---

# 3975. Alert-CLIP: Abnormality-aware Latent-Enhanced Representation Tuning of CLIP for Video Anomaly Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Alert-CLIP_Abnormality-aware_Latent-Enhanced_Representation_Tuning_of_CLIP_for_Video_Anomaly_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Alert-CLIP_Abnormality-aware_Latent-Enhanced_Representation_Tuning_of_CLIP_for_Video_Anomaly_CVPR_2026_paper.pdf
- Authors: Zhu, Yiyan, Zhang, Menghao, Sun, Haifeng, Ren, Pengfei, Chu, Xianao, Xu, Chenye, Tan, Hong, Wang, Jinghan, Qi, Qi, Wang, Jingyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/3975 - Alert-CLIP - Abnormality-aware Latent-Enhanced Representation Tuning of CLIP for Video Anomaly Detection]]

## Concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/video-anomaly-detection|Video Anomaly Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Abstract

With the rise of pre-trained vision-language models such as CLIP, performing video anomaly detection
(VAD) through cross-modal reasoning has become an emerging trend. However, we observe that CLIP
still suffers from weak abnormality awareness: normal and abnormal descriptions are highly entangled
in the text embedding space, causing video features to assign nearly indistinguishable similarity
scores to both types of prompts. To address this issue, we propose Alert-CLIP, an abnormality-aware
latent-enhanced tuning framework that tailors CLIP for VAD. Alert-CLIP introduces a multi-level
alignment strategy: (1) video-label alignment, which reshapes the semantic space to establish a
coarse-level foundation for abnormality awareness; (2) region-text alignment, which explicitly
associates anomaly-related regions with their detailed descriptions to strengthen fine-grained
perception; and (3) region-semantic alignment, which further contrasts anomalous regions against
multiple hard negative samples, enhancing abnormality-aware discrimination.Extensive experiments on
four benchmarks demonstrate that Alert-CLIP consistently surpasses vanilla CLIP across supervised,
zero-shot, and open-vocabulary settings, providing a solid foundation for future CLIP-based VAD
research.

