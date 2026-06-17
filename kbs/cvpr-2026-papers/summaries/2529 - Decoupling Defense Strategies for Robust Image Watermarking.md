---
doc_type: short
full_text: sources/2529 - Decoupling Defense Strategies for Robust Image Watermarking.md
---

# 2529. Decoupling Defense Strategies for Robust Image Watermarking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Decoupling Defense Strategies for Robust Image Watermarking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Decoupling_Defense_Strategies_for_Robust_Image_Watermarking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Decoupling_Defense_Strategies_for_Robust_Image_Watermarking_CVPR_2026_paper.pdf

## Abstract-backed summary

Deep learning-based image watermarking, while robust against conventional distortions, remains
vulnerable to advanced adversarial and regeneration attacks. Conventional countermeasures, which
jointly optimize the encoder and decoder via a noise layer, face 2 inevitable challenges:(1)
decrease of clean accuracy due to decoder adversarial training and (2) limited robustness due to
simultaneous training of all three advanced attacks.To overcome these issues, we propose AdvMark, a
novel two-stage fine-tuning framework that decouples the defense strategies. In stage 1, we address
adversarial vulnerability via a tailored adversarial training paradigm that primarily fine-tunes the
encoder while only conditionally updating the decoder. This approach learns to move the image into a
non-attackable region, rather than modifying the decision boundary, thus preserving clean
accuracy.In stage 2, we tackle distortion and regeneration attacks via direct image optimization. To
preserve the adversarial robustness gained in stage 1, we formulate a principled, constrained image
loss with theoretical guarantees, which balances the deviation from cover and previous encoded
images. We also propose a quality-aware early-stop to further guarantee the lower bound of visual
quality.Extensive experiments demonstrate AdvMark outperforms with the highest image quality and
comprehensive robustness, i.e. up to 29%, 33% and 46% accuracy improvement for distortion,
regeneration and adversarial attacks, respectively.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/watermarking|Watermarking]]

## Source note

- [[sources/2529 - Decoupling Defense Strategies for Robust Image Watermarking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Jiahui, Deng, Zehang, Zhang, Zeyu, Li, Chaoyang, Jia, Lianchen, Sun, Lifeng

