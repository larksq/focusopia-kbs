---
doc_type: short
full_text: sources/3090 - PPM-CLIP - Probabilistic Prompt Modeling for Generalizable AI-Generated Image Detection.md
---

# 3090. PPM-CLIP: Probabilistic Prompt Modeling for Generalizable AI-Generated Image Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** PPM-CLIP: Probabilistic Prompt Modeling for Generalizable AI-Generated Image Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_PPM-CLIP_Probabilistic_Prompt_Modeling_for_Generalizable_AI-Generated_Image_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_PPM-CLIP_Probabilistic_Prompt_Modeling_for_Generalizable_AI-Generated_Image_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid rise of highly realistic AI-generated images necessitates reliable and generalizable
detection methods. However, existing methods are constrained by their discriminative nature: by
learning a single static decision boundary, they tend to memorize generator-specific artifacts and
consequently fail to generalize to the unseen distributions of new generative models. To overcome
this limitation, we propose PPM-CLIP, a new framework that shifts from static classification to
conditional generative modeling based on the CLIP vision-language model. Instead of learning a fixed
decision boundary, a Probabilistic Prompt Modeling (PPM) module is used as a generator that produces
an adaptive distribution of prompts according to the input image. This allows the model to flexibly
capture novel artifacts, rather than matching them against fixed templates. In addition, to enhance
the visual encoder's sensitivity to subtle artifacts, a Patch-Wise Contrastive Learning (PWCL)
strategy is introduced. Extensive experiments on Ojha, GenImage, and DRCT benchmarks demonstrate
that our generative paradigm significantly outperforms state-of-the-art methods, especially in
cross-domain detection.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/deepfake-detection|Deepfake Detection]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3090 - PPM-CLIP - Probabilistic Prompt Modeling for Generalizable AI-Generated Image Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xinyuan, Lai, Yingxin, Luo, Zhiming, Liu, Zhihui

