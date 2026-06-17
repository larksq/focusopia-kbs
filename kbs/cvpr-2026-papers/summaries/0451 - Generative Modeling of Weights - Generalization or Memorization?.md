---
doc_type: short
full_text: sources/0451 - Generative Modeling of Weights - Generalization or Memorization?.md
---

# 0451. Generative Modeling of Weights: Generalization or Memorization?

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generative Modeling of Weights: Generalization or Memorization?
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zeng_Generative_Modeling_of_Weights_Generalization_or_Memorization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zeng_Generative_Modeling_of_Weights_Generalization_or_Memorization_CVPR_2026_paper.pdf

## Abstract-backed summary

Generative models, with their success in image and video generation, have recently been explored for
synthesizing effective neural network weights. These approaches take trained neural network
checkpoints as training data, and aim to generate high-performing neural network weights during
inference. In this work, we examine four representative, well-known methods in this emerging area on
their ability to generate novel model weights, i.e., weights that are different from the checkpoints
seen during training. Contrary to claims in prior work, we find that these methods synthesize
weights largely by memorization: they produce either replicas, or at best simple interpolations, of
the training checkpoints. Current methods fail to outperform simple baselines, such as adding noise
to the weights or taking a simple weight ensemble, in obtaining different and simultaneously
high-performing models. Our further results suggest that the memorization potentially resulted from
limited data, overparameterized models, and the underuse of structural priors specific to weight
data. Our findings highlight the need for more careful design and evaluation of generative models in
new domains.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0451 - Generative Modeling of Weights - Generalization or Memorization?]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zeng, Boya, Yin, Yida, Xu, Zhiqiu, Liu, Zhuang

