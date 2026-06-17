---
doc_type: short
full_text: sources/3759 - VA-p - Variational Policy Alignment for Pixel-Aware Autoregressive Generation.md
---

# 3759. VA-p: Variational Policy Alignment for Pixel-Aware Autoregressive Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** VA-p: Variational Policy Alignment for Pixel-Aware Autoregressive Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liao_VA-p_Variational_Policy_Alignment_for_Pixel-Aware_Autoregressive_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liao_VA-p_Variational_Policy_Alignment_for_Pixel-Aware_Autoregressive_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Autoregressive (AR) visual generation relies on tokenizers to map images to and from discrete
sequences. However, tokenizers are trained to reconstruct clean images from ground-truth tokens,
while AR generators are optimized only for token likelihood. This misalignment leads to generated
token sequences that may decode into low-quality images, without direct supervision from the pixel
space. We propose VA-\boldsymbol \pi , a lightweight post-training framework that directly optimizes
AR models with a principled pixel-space objective. VA-\pi formulates the generator-tokenizer
alignment as a variational optimization, deriving an evidence lower bound (ELBO) that unifies pixel
reconstruction and autoregressive modeling. To optimize under the discrete token space, VA-\pi
introduces a reinforcement-based alignment strategy that treats the AR generator as a policy, uses
pixel-space reconstruction quality as its intrinsic reward. The reward is measured by how well the
predicted token sequences can reconstruct the original image under teacher forcing, giving the model
direct pixel-level guidance without expensive free-running sampling.The regularization term of the
ELBO serves as a natural regularizer, maintaining distributional consistency. VA-\pi enables rapid
adaptation of existing AR generators, without neither tokenizer retraining nor external reward
models. With only 1% ImageNet-1K data and 25 minutes of tuning, it reduces FID from 14.36 to 7.65
and improves IS from 86.55 to 116.70 on LlamaGen-XXL, while also yielding notable gains in the
text-to-image task on GenEval for both visual generation model (LlamaGen: from 0.306 to 0.339) and
unified multi-modal model (Janus-Pro: from 0.725 to 0.744).

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3759 - VA-p - Variational Policy Alignment for Pixel-Aware Autoregressive Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liao, Xinyao, He, Qiyuan, Xu, Kai, Qu, Xiaoye, Li, Yicong, Wei, Wei, Yao, Angela

