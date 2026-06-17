---
doc_type: short
full_text: sources/1804 - Omni-Fake - Benchmarking Unified Multimodal Social Media Deepfake Detection.md
---

# 1804. Omni-Fake: Benchmarking Unified Multimodal Social Media Deepfake Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Omni-Fake: Benchmarking Unified Multimodal Social Media Deepfake Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Omni-Fake_Benchmarking_Unified_Multimodal_Social_Media_Deepfake_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Omni-Fake_Benchmarking_Unified_Multimodal_Social_Media_Deepfake_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Deepfakes proliferating on social media threaten authenticity, information integrity, and
digital forensics. Existing benchmarks are constrained by their single-modality scope, simplified
manipulations, or unrealistic distributions, which limit their ability to assess real-world
robustness. We present Omni-Fake, a unified omni-dataset for comprehensive multimodal deepfake
detection in social-media settings. It comprises Omni-Fake-Set, a large-scale, high-quality dataset
with 1M+ samples, and Omni-Fake-OOD, an out-of-distribution benchmark with 100k+ samples
intentionally excluded from training to evaluate generalization. Omni-Fake spans four
modalities--image, audio, video, and audio-video talking head and supports a joint
detection-localization-explanation protocol. For images, audio, and videos, we define a ternary task
(real / partially manipulated / fully synthetic) with spatial or temporal localization masks for
fine-grained reasoning. Talking heads are formulated as an audio-video fusion binary task targeting
speaking digital humans and lip-synced avatar forgeries. On top of Omni-Fake, we further propose
Omni-Fake-R1, a reinforcement-learning-driven multimodal detector that adaptively integrates visual
and auditory cues and outputs structured decisions, localization, and natural-language explanations.
Extensive experiments show significant gains in detection accuracy, cross-modal generalization, and
explainability over state-of-the-art baselines. Code will be released.

## Key concepts

- [[concepts/deepfake-detection|Deepfake Detection]]
- [[concepts/media-forensics|Media Forensics]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]

## Source note

- [[sources/1804 - Omni-Fake - Benchmarking Unified Multimodal Social Media Deepfake Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Tianxiao, Huang, Zhenglin, Wen, Haiquan, He, Yiwei, Li, Xinze, Zhu, Bingyu, Duan, Wuhui, Chen, Congang, Fu, Zeyu, Dong, Yi, Wu, Baoyuan, Li, Xiangtai, Cheng, Guangliang

