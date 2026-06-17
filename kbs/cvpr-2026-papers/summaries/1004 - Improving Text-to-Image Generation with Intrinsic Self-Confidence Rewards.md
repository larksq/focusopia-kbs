---
doc_type: short
full_text: sources/1004 - Improving Text-to-Image Generation with Intrinsic Self-Confidence Rewards.md
---

# 1004. Improving Text-to-Image Generation with Intrinsic Self-Confidence Rewards

**Source type:** CVPR 2026 accepted paper
**Paper title:** Improving Text-to-Image Generation with Intrinsic Self-Confidence Rewards
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Improving_Text-to-Image_Generation_with_Intrinsic_Self-Confidence_Rewards_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Improving_Text-to-Image_Generation_with_Intrinsic_Self-Confidence_Rewards_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-image generation powers content creation across design, media, and data augmentation.
Post-training of text-to-image generative models is a promising path to improve human preference
alignment, factuality, and aesthetics. We introduce SOLACE (Self-Originating LAtent Confidence
Estimation), a post-training framework that replaces external reward supervision with an internal
self-confidence signal: we re-noise the model's own outputs and measure how accurately it recovers
the injected noise, treating low reconstruction error as high self-confidence. SOLACE converts this
intrinsic signal into scalar rewards for reinforcement learning, requiring no external reward
models, annotators, or preference data. By reinforcing high-confidence generations, SOLACE delivers
consistent gains in compositional generation, text rendering, and text-image alignment. Integrating
SOLACE with external rewards yields complementary improvements while alleviating reward hacking.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1004 - Improving Text-to-Image Generation with Intrinsic Self-Confidence Rewards]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Seungwook, Cho, Minsu

