---
doc_type: short
full_text: sources/2406 - CTCal - Rethinking Text-to-Image Diffusion Models via Cross-Timestep Self-Calibration.md
---

# 2406. CTCal: Rethinking Text-to-Image Diffusion Models via Cross-Timestep Self-Calibration

**Source type:** CVPR 2026 accepted paper
**Paper title:** CTCal: Rethinking Text-to-Image Diffusion Models via Cross-Timestep Self-Calibration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_CTCal_Rethinking_Text-to-Image_Diffusion_Models_via_Cross-Timestep_Self-Calibration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_CTCal_Rethinking_Text-to-Image_Diffusion_Models_via_Cross-Timestep_Self-Calibration_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advancements in text-to-image synthesis have been largely propelled by diffusion-based
models, yet achieving precise alignment between text prompts and generated images remains a
persistent challenge. We find that this difficulty arises primarily from the limitations of
conventional diffusion loss, which provides only implicit supervision for modeling fine-grained
text-image correspondence. In this paper, we introduce Cross-Timestep Self-Calibration (CTCal),
founded on the supporting observation that establishing accurate text-image alignment within
diffusion models becomes progressively more difficult as the timestep increases. CTCal leverages the
reliable text-image alignment (i.e., cross-attention maps) formed at smaller timesteps with less
noise to calibrate the representation learning at larger timesteps with more noise, thereby
providing explicit supervision during training. We further propose a timestep-aware adaptive
weighting to achieve a harmonious integration of CTCal and diffusion loss. CTCal is model-agnostic
and can be seamlessly integrated into existing text-to-image diffusion models, encompassing both
diffusion-based (e.g., SD 2.1) and flow-based approaches (e.g., SD 3). Extensive experiments on
T2I-Compbench++ and GenEval benchmarks demonstrate the effectiveness and generalizability of the
proposed CTCal. Our code is available at https://github.com/xiefan-guo/ctcal.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2406 - CTCal - Rethinking Text-to-Image Diffusion Models via Cross-Timestep Self-Calibration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Xiefan, Ma, Xinzhu, Zhang, Haiyu, Huang, Di

