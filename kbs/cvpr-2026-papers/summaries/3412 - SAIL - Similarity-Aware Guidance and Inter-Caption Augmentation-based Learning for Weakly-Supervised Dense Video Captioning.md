---
doc_type: short
full_text: sources/3412 - SAIL - Similarity-Aware Guidance and Inter-Caption Augmentation-based Learning for Weakly-Supervised Dense Video Captioning.md
---

# 3412. SAIL: Similarity-Aware Guidance and Inter-Caption Augmentation-based Learning for Weakly-Supervised Dense Video Captioning

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAIL: Similarity-Aware Guidance and Inter-Caption Augmentation-based Learning for Weakly-Supervised Dense Video Captioning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_SAIL_Similarity-Aware_Guidance_and_Inter-Caption_Augmentation-based_Learning_for_Weakly-Supervised_Dense_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_SAIL_Similarity-Aware_Guidance_and_Inter-Caption_Augmentation-based_Learning_for_Weakly-Supervised_Dense_CVPR_2026_paper.pdf

## Abstract-backed summary

Weakly-Supervised Dense Video Captioning aims to localize and describe events in videos trained only
on caption annotations, without temporal boundaries. Prior work introduced an implicit supervision
paradigm based on Gaussian masking and complementary captioning. However, existing method focus
merely on generating non-overlapping masks without considering their semantic relationship to
corresponding events, resulting in simplistic, uniformly distributed masks that fail to capture
semantically meaningful regions. Moreover, relying solely on ground-truth captions leads to
sub-optimal performance due to the inherent sparsity of existing datasets. In this work, we propose
SAIL, which constructs semantically-aware masks through cross-modal alignment. Our similarity-aware
training objective guides masks to emphasize video regions with high similarity to their
corresponding event captions. Furthermore, to guide more accurate mask generation under sparse
annotation settings, we introduce an LLM-based augmentation strategy that generates synthetic
captions to provide additional alignment signals. These synthetic captions are incorporated through
an inter-mask mechanism, providing auxiliary guidance for precise temporal localization without
degrading the main objective. Experiments on ActivityNet Captions and YouCook2 demonstrate
state-of-the-art performance on both captioning and localization metrics.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3412 - SAIL - Similarity-Aware Guidance and Inter-Caption Augmentation-based Learning for Weakly-Supervised Dense Video Captioning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Ye-Chan, Cha, SeungJu, Kim, Si-Woo, Jeon, Minju, Kim, Hyungee, Kim, Dong-Jin

