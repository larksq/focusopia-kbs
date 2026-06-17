---
doc_type: short
full_text: sources/3871 - Unleashing Vision-Language Semantics for Deepfake Video Detection.md
---

# 3871. Unleashing Vision-Language Semantics for Deepfake Video Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unleashing Vision-Language Semantics for Deepfake Video Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Unleashing_Vision-Language_Semantics_for_Deepfake_Video_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Unleashing_Vision-Language_Semantics_for_Deepfake_Video_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent Deepfake Video Detection (DFD) studies have demonstrated that pre-trained Vision-Language
Models (VLMs) such as CLIP exhibit strong generalization capabilities in detecting artifacts across
different identities. However, existing approaches focus on leveraging visual features only,
overlooking their most distinctive strength -- the rich vision-language semantics embedded in the
latent space. We propose VLAForge, a novel DFD framework that unleashes the potential of such
cross-modal semantics to enhance model's discriminability in deepfake detection. This work i)
enhances the visual perception of VLM through a ForgePerceiver, which acts as an independent learner
to capture diverse, subtle forgery cues both granularly and holistically, while preserving the
pretrained Vision-Language Alignment (VLA) knowledge, and ii) provides a complementary
discriminative cue -- Identity-Aware VLA score, derived by coupling cross-modal semantics with the
forgery cues learned by ForgePerceiver. Notably, the VLA score is augmented by an identity
prior-informed text prompting to capture authenticity cues tailored to each identity, thereby
enabling more discriminative cross-modal semantics. Comprehensive experiments on video DFD
benchmarks, including classical face-swapping forgeries and recent full-face generation forgeries,
demonstrate that our VLAForge substantially outperforms state-of-the-art methods at both frame and
video levels. Code is available at https://github.com/mala-lab/VLAForge.

## Key concepts

- [[concepts/deepfake-detection|Deepfake Detection]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3871 - Unleashing Vision-Language Semantics for Deepfake Video Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Jiawen, Miao, Yunqi, Zhang, Xueyi, Deng, Jiankang, Pang, Guansong

