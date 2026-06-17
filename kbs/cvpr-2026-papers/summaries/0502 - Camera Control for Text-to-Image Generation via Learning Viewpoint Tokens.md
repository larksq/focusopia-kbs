---
doc_type: short
full_text: sources/0502 - Camera Control for Text-to-Image Generation via Learning Viewpoint Tokens.md
---

# 0502. Camera Control for Text-to-Image Generation via Learning Viewpoint Tokens

**Source type:** CVPR 2026 accepted paper
**Paper title:** Camera Control for Text-to-Image Generation via Learning Viewpoint Tokens
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_Camera_Control_for_Text-to-Image_Generation_via_Learning_Viewpoint_Tokens_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_Camera_Control_for_Text-to-Image_Generation_via_Learning_Viewpoint_Tokens_CVPR_2026_paper.pdf

## Abstract-backed summary

Current text-to-image models struggle to provide precise camera control using natural language
alone. In this work, we present a framework for precise camera control with global scene
understanding in text-to-image generation by learning parametric camera tokens. We fine-tune image
generation models for viewpoint-conditioned text-to-image generation on a curated dataset that
combines 3D-rendered images for geometric supervision and photorealistic augmentations for
appearance and background diversity. Qualitative and quantitative experiments demonstrate that our
method achieves state-of-the-art accuracy while preserving image quality and prompt fidelity. Unlike
prior methods that overfit to object-specific appearance correlations, our viewpoint tokens learn
factorized geometric representations that transfer to unseen object categories. Our work shows that
text-vision latent spaces can be endowed with explicit 3D camera structure, offering a pathway
toward geometrically-aware prompts for text-to-image generation. Project page:
https://randdl.github.io/viewtoken_control/

## Key concepts

- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0502 - Camera Control for Text-to-Image Generation via Learning Viewpoint Tokens]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Xinxuan, Fowlkes, Charless, Berg, Alexander C.

