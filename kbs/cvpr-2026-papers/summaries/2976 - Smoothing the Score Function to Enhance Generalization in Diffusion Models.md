---
doc_type: short
full_text: sources/2976 - Smoothing the Score Function to Enhance Generalization in Diffusion Models.md
---

# 2976. Smoothing the Score Function to Enhance Generalization in Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Smoothing the Score Function to Enhance Generalization in Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Smoothing_the_Score_Function_to_Enhance_Generalization_in_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Smoothing_the_Score_Function_to_Enhance_Generalization_in_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models achieve remarkable generation quality, yet face a fundamental challenge known as
memorization, where generated samples can replicate training samples exactly. We develop a
theoretical framework to explain this phenomenon by showing that the empirical score function (the
score function corresponding to the empirical distribution) is a weighted sum of the score functions
of Gaussian distributions, in which the weights are sharp softmax functions. This structure causes
individual training samples to dominate the score function, resulting in sampling collapse. In
practice, approximating the empirical score function with a neural network can partially alleviate
this issue and improve generalization. Our theoretical framework explains why: In training, the
neural network learns a smoother approximation of the weighted sum, allowing the sampling process to
be influenced by local manifolds rather than single points. Leveraging this insight, we propose two
novel methods to further enhance generalization: (1) Noise Unconditioning enables each training
sample to adaptively determine its score function weight to increase the effect of more training
samples, thereby preventing single-point dominance and mitigating collapse. (2) Temperature
Smoothing introduces an explicit parameter to control the smoothness. By increasing the temperature
in the softmax weights, we naturally reduce the dominance of any single training sample and mitigate
memorization. Experiments across multiple datasets validate our theoretical analysis and demonstrate
the effectiveness of the proposed methods in improving generalization while maintaining high
generation quality.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2976 - Smoothing the Score Function to Enhance Generalization in Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Xinyu, Zhang, Jiawei, Wright, Stephen J.

