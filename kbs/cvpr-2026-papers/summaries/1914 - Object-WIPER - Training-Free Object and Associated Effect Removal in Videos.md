---
doc_type: short
full_text: sources/1914 - Object-WIPER - Training-Free Object and Associated Effect Removal in Videos.md
---

# 1914. Object-WIPER: Training-Free Object and Associated Effect Removal in Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Object-WIPER: Training-Free Object and Associated Effect Removal in Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kushwaha_Object-WIPER_Training-Free_Object_and_Associated_Effect_Removal_in_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kushwaha_Object-WIPER_Training-Free_Object_and_Associated_Effect_Removal_in_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

In this paper, we introduce Object-WIPER, a training-free framework for removing dynamic objects and
their associated visual effects from videos, and inpainting them with semantically consistent and
temporally coherent content. Our approach leverages a pre-trained text-to-video diffusion
transformer (DiT). Given an input video, a user-provided object mask, and query tokens describing
the target object and its effects, we localize relevant visual tokens via visual-text
cross-attention and visual self-attention. This produces an intermediate effect mask that we fuse
with the user mask to obtain a final foreground token mask to replace. We first invert the video
through the DiT to obtain structured noise, then reinitialize the masked tokens with Gaussian noise
while preserving background tokens. During denoising, we copy values for the background tokens saved
during inversion to maintain scene fidelity. To address the lack of suitable evaluation, we
introduce a new object removal metric that rewards temporal consistency among foreground tokens
across consecutive frames, coherence between foreground and background tokens within each frame, and
dissimilarity between the input and output foreground tokens. Experiments on DAVIS and a newly
curated real-world associated effect benchmark WIPER-Bench show that Object-WIPER surpasses both
training-based and training-free baselines in terms of the metric, achieving clean removal and
temporally stable reconstruction without any retraining. Our new benchmark, source code, and
pre-trained models will be publicly available.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1914 - Object-WIPER - Training-Free Object and Associated Effect Removal in Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kushwaha, Saksham Singh, Nag, Sayan, Tian, Yapeng, Kulkarni, Kuldeep

