---
doc_type: short
full_text: sources/3208 - What Matters in Practical Learned Image Compression.md
---

# 3208. What Matters in Practical Learned Image Compression

**Source type:** CVPR 2026 accepted paper
**Paper title:** What Matters in Practical Learned Image Compression
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tatwawadi_What_Matters_in_Practical_Learned_Image_Compression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tatwawadi_What_Matters_in_Practical_Learned_Image_Compression_CVPR_2026_paper.pdf

## Abstract-backed summary

One of the major differentiators unlocked by learned codecs relative to their hard-coded traditional
counterparts is their ability to be optimized directly to appeal to the human visual system. Despite
this potential, a perceptual yet practical image codec is yet to be proposed.In this work, we aim to
close this gap. We conduct a comprehensive study of the key modeling choices that govern the design
of a practical learned image codec, jointly optimized for perceptual quality and runtime --
including within the ablations several novel techniques. We then perform performance-aware neural
architecture search over millions of backbone configurations to identify models that achieve the
target on-device runtime while maximizing compression performance as captured by perceptual metrics.
We combine the various optimizations to construct a new codec that achieves a significantly improved
tradeoff between speed and perceptual quality. Based on rigorous subjective user studies, it
provides 2.3-3x bitrate savings against AV1, AV2, VVC, ECM and JPEG-AI, and 20-40% bitrate savings
against the best learned codec alternatives. At the same time, on an iPhone 17 Pro Max, it encodes
12MP images as fast as 230ms, and decodes them in 150ms -- faster than most top ML-based codecs run
on a V100 GPU.

## Key concepts

- [[concepts/image-compression|Image Compression]]
- [[concepts/learned-image-compression|Learned Image Compression]]
- [[concepts/neural-compression|Neural Compression]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/3208 - What Matters in Practical Learned Image Compression]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tatwawadi, Kedar, Rahimzadeh, Parisa, Sun, Zhanghao, Chen, Zhiqi, Yang, Ziyun, Nair, Sanjay, Hasteer, Divija, Rippel, Oren

