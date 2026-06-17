---
doc_type: short
full_text: sources/0963 - DUO-VSR - Dual-Stream Distillation for One-Step Video Super-Resolution.md
---

# 0963. DUO-VSR: Dual-Stream Distillation for One-Step Video Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** DUO-VSR: Dual-Stream Distillation for One-Step Video Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lv_DUO-VSR_Dual-Stream_Distillation_for_One-Step_Video_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lv_DUO-VSR_Dual-Stream_Distillation_for_One-Step_Video_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based video super-resolution (VSR) achieves remarkable fidelity but suffers from
prohibitive sampling cost. While distribution matching distillation (DMD) accelerates diffusion
models to one-step generation, directly applying it to VSR leads to training instability and
degraded, insufficient supervision.To address these issues, we propose DUO-VSR, a three-stage
framework centered on a DUal-Stream Distillation strategy that integrates distribution matching and
adversarial supervision for One-step VSR.We first adopt a Progressive Guided Distillation
Initialization to stabilize subsequent training through trajectory-preserving distillation.We then
introduce a Dual-Stream Distillation Strategy to jointly optimize DMD and Real-Fake Score Feature
GAN (RFS-GAN) streams, with the latter providing complementary adversarial supervision using
features from both real and fake score models.Finally, a Preference-Guided Refinement aligns the
student with perceptual quality preferences.Comprehensive experiments demonstrate that DUO-VSR
achieves superior visual quality and efficiency over previous one-step VSR methods.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Source note

- [[sources/0963 - DUO-VSR - Dual-Stream Distillation for One-Step Video Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lv, Zhengyao, Xia, Menghan, Wang, Xintao, Wong, Kwan-Yee K.

