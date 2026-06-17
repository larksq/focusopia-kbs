---
doc_type: short
full_text: sources/2388 - DiffusionFF - A Diffusion-based Framework for Joint Face Forgery Detection and Fine-Grained Artifact Localization.md
---

# 2388. DiffusionFF: A Diffusion-based Framework for Joint Face Forgery Detection and Fine-Grained Artifact Localization

**Source type:** CVPR 2026 accepted paper
**Paper title:** DiffusionFF: A Diffusion-based Framework for Joint Face Forgery Detection and Fine-Grained Artifact Localization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_DiffusionFF_A_Diffusion-based_Framework_for_Joint_Face_Forgery_Detection_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_DiffusionFF_A_Diffusion-based_Framework_for_Joint_Face_Forgery_Detection_and_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid evolution of deepfake technologies demands robust and reliable face forgery detection
algorithms. While determining whether an image has been manipulated remains essential, the ability
to precisely localize forgery clues is also important for enhancing model explainability and
building user trust. To address this dual challenge, we introduce DiffusionFF, a diffusion-based
framework that simultaneously performs face forgery detection and fine-grained artifact
localization. Our key idea is to establish a novel encoder-decoder architecture: a pretrained
forgery detector serves as a powerful "artifact encoder", and a denoising diffusion model is
repurposed as an "artifact decoder". Conditioned on multi-scale forgery-related features extracted
by the encoder, the decoder progressively synthesizes a detailed artifact localization map. We then
fuse this fine-grained localization map with high-level semantic features from the forgery detector,
leading to substantial improvements in detection capability. Extensive experiments show that
DiffusionFF achieves state-of-the-art (SOTA) performance across multiple benchmarks, underscoring
its superior effectiveness and explainability.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/deepfake-detection|Deepfake Detection]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]

## Source note

- [[sources/2388 - DiffusionFF - A Diffusion-based Framework for Joint Face Forgery Detection and Fine-Grained Artifact Localization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Siran, Zhang, Haoyuan, Gao, Li, Zhang, Tianshuo, Zhu, Xiangyu, Li, Bao, Zhao, Weisong, Lei, Zhen

