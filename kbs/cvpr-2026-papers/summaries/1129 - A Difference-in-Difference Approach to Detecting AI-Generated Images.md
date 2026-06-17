---
doc_type: short
full_text: sources/1129 - A Difference-in-Difference Approach to Detecting AI-Generated Images.md
---

# 1129. A Difference-in-Difference Approach to Detecting AI-Generated Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** A Difference-in-Difference Approach to Detecting AI-Generated Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qi_A_Difference-in-Difference_Approach_to_Detecting_AI-Generated_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qi_A_Difference-in-Difference_Approach_to_Detecting_AI-Generated_Images_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models are able to produce AI-generated images that are almost indistinguishable from real
ones, raising concerns about their potential misuse and posing substantial challenges for detecting
them. Many existing detectors rely on reconstruction error -- the difference between the input image
and its reconstructed version -- as the basis for distinguishing real from fake images. However,
these detectors become less effective as modern AI-generated images become increasingly similar to
real ones. To address this challenge, we propose a novel difference-in-difference method. Instead of
directly using the reconstruction error (a first-order difference), we compute the difference in
reconstruction error -- a second-order difference -- for variance reduction and improving detection
accuracy. Extensive experiments demonstrate that our method achieves strong generalization
performance, enabling reliable detection of AI-generated images in the era of generative AI. Code is
available at https://github.com/Qixinyi1122-lucky/DID.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/diffusion-models|Diffusion Models]]

## Source note

- [[sources/1129 - A Difference-in-Difference Approach to Detecting AI-Generated Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qi, Xinyi, Ye, Kai, Shi, Chengchun, Yang, Ying, Zhu, Jin, Zhou, Hongyi

