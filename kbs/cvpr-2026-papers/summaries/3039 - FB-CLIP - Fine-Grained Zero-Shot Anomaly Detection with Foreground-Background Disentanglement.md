---
doc_type: short
full_text: sources/3039 - FB-CLIP - Fine-Grained Zero-Shot Anomaly Detection with Foreground-Background Disentanglement.md
---

# 3039. FB-CLIP: Fine-Grained Zero-Shot Anomaly Detection with Foreground-Background Disentanglement

**Source type:** CVPR 2026 accepted paper
**Paper title:** FB-CLIP: Fine-Grained Zero-Shot Anomaly Detection with Foreground-Background Disentanglement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_FB-CLIP_Fine-Grained_Zero-Shot_Anomaly_Detection_with_Foreground-Background_Disentanglement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_FB-CLIP_Fine-Grained_Zero-Shot_Anomaly_Detection_with_Foreground-Background_Disentanglement_CVPR_2026_paper.pdf

## Abstract-backed summary

Fine-grained anomaly detection is crucial in industrial and medical applications, but labeled
anomalies are often scarce, making zero-shot detection challenging. While vision-language models
like CLIP offer promising solutions, they struggle with foreground-background feature entanglement
and coarse textual semantics. We propose FB-CLIP, a framework that enhances anomaly localization via
multi-strategy textual representations and foreground-background separation. In the textual
modality, it combines End-of-Text features, global-pooled representations, and attention-weighted
token features for richer semantic cues. In the visual modality, multi-view soft separation along
identity, semantic, and spatial dimensions, together with background suppression, reduces
interference and improves discriminability. Semantic Consistency Regularization (SCR) aligns image
features with normal and abnormal textual prototypes, suppressing uncertain matches and enlarging
semantic gaps. Experiments show that FB-CLIP effectively distinguishes anomalies from complex
backgrounds, achieving accurate fine-grained anomaly detection and localization under zero-shot
settings. Code : \href https://github.com/Xi-Mu-Yu/FB-CLIP https://github.com/Xi-Mu-Yu/FB-CLIP .

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]
- [[concepts/zero-shot-anomaly-detection|Zero-Shot Anomaly Detection]]

## Source note

- [[sources/3039 - FB-CLIP - Fine-Grained Zero-Shot Anomaly Detection with Foreground-Background Disentanglement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Ming, Huo, Yongsheng, Dou, Mingyu, Yin, Jianfu, Zhao, Peng, Wang, Yao, Hu, Cong, Hu, Bingliang, Wang, Quan

