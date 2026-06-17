---
doc_type: short
full_text: sources/2072 - Text-guided Feature Disentanglement for Cross-modal Gait Recognition.md
---

# 2072. Text-guided Feature Disentanglement for Cross-modal Gait Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Text-guided Feature Disentanglement for Cross-modal Gait Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_Text-guided_Feature_Disentanglement_for_Cross-modal_Gait_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_Text-guided_Feature_Disentanglement_for_Cross-modal_Gait_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

Gait recognition is a biometric technique that identifies individuals based on their walking
patterns, offering advantages in long-range, non-intrusive scenarios. However, real-world scenarios
often involve heterogeneous sensing modalities such as LiDAR and RGB cameras, making LiDAR-Camera
Cross-modal Gait recognition (LCCGR) a critical yet challenging task due to the substantial modality
gap between 2D videos and 3D point cloud sequences. To address this challenge, we propose TCFDNet, a
Text-guided Cross-modal Feature Disentanglement Network, which leverages modality-aware textual
priors as semantic anchors to guide the learning of disentangled modality-shared representations.
Specifically, we construct a Gait Modality Text Dictionary (GMTD) using large language models to
generate rich semantic descriptions of gait across modalities and viewpoints. A CLIP-based
Multi-grained Feature Encoder then aligns visual and textual features within a unified
vision-language space. Furthermore, the Text-guided Feature Disentanglement (TFD) module selects the
top\text - k matched textual descriptions to reconstruct modality-specific representations and
derive modality-shared features via residual decomposition and orthogonality constraints. To
mitigate the fragility of the disentangled shared features, we propose a Feature Stability
Enhancement (FSE) module, which models spatial and channel-wise correlations to improve feature
robustness. In addition, a cross-modal patch exchange strategy is introduced to further improve
generalization. Extensive experiments on SUSTech1K and FreeGait datasets demonstrate that TCFDNet
achieves new state-of-the-art results and validate the effectiveness of the proposed modules.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2072 - Text-guided Feature Disentanglement for Cross-modal Gait Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Zhiyang, Cheng, Ming

