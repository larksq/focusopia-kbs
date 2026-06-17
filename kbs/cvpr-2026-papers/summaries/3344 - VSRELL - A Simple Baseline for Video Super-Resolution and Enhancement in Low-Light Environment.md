---
doc_type: short
full_text: sources/3344 - VSRELL - A Simple Baseline for Video Super-Resolution and Enhancement in Low-Light Environment.md
---

# 3344. VSRELL: A Simple Baseline for Video Super-Resolution and Enhancement in Low-Light Environment

**Source type:** CVPR 2026 accepted paper
**Paper title:** VSRELL: A Simple Baseline for Video Super-Resolution and Enhancement in Low-Light Environment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hui_VSRELL_A_Simple_Baseline_for_Video_Super-Resolution_and_Enhancement_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hui_VSRELL_A_Simple_Baseline_for_Video_Super-Resolution_and_Enhancement_in_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose an integrated learning scheme of Video Super-Resolution and Enhancement in Low-Light
environment, named VSRELL, which aims to recover Well-Illuminated High-Resolution (WIHR) sequence
from Low-Light Low-Resolution (LLLR) counterparts. Due to the complex coupling of multiple
degradations, this joint task has received relatively little attention. Our approach jointly models
illumination enhancement and spatial-temporal super-resolution to disentangle intertwined
degradations. Specifically, we introduce an Illumination-Noise Co-Optimization (INCO) network that
employs a dynamic window partitioning strategy to explicitly model physical priors of illumination
variations and noise distributions within individual frames of a long-term sequence. This
effectively suppresses cross-frame noise accumulation and illumination flickering, achieving
simultaneous optimization of motion compensation and brightness correction.Additionally, an
Illumination-Sensitive Feature Propagation (ISFP) mechanism is introduced, which utilizes
hierarchical illumination-sensing gating unit to adaptively modulate feature channel responses. By
adjusting feature propagation intensity and using memory feature attenuation strategy, it can
enhance the weighting of high-quality features and suppress error accumulation propagation and
strengthen transmission efficiency. The experiments show that VSRELL can explicitly strengthen the
brightness continuity and texture fidelity of the restored output, maintaining temporal consistency
across the video.

## Key concepts

- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3344 - VSRELL - A Simple Baseline for Video Super-Resolution and Enhancement in Low-Light Environment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hui, Yanming, Shang, Fanhua, Liu, Hongying, Wang, Ben, Zhang, Zhenwei, Wan, Liang, Feng, Wei, Xue, Tong, Lv, Bingqin

