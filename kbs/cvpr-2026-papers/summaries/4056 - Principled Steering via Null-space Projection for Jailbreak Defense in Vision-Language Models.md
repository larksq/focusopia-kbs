---
doc_type: short
full_text: sources/4056 - Principled Steering via Null-space Projection for Jailbreak Defense in Vision-Language Models.md
---

# 4056. Principled Steering via Null-space Projection for Jailbreak Defense in Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Principled Steering via Null-space Projection for Jailbreak Defense in Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Principled_Steering_via_Null-space_Projection_for_Jailbreak_Defense_in_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Principled_Steering_via_Null-space_Projection_for_Jailbreak_Defense_in_Vision-Language_CVPR_2026_paper.pdf

## Abstract-backed summary

As vision-language models (VLMs) are increasingly deployed in open-world scenarios, they can be
easily induced by visual jailbreak attacks to generate harmful content, posing serious risks to
model safety and trustworthy usage.Recent activation steering methods inject directional vectors
into model activations during inference to induce refusal behaviors and have demonstrated
effectiveness.However, a steering vector may both enhance refusal ability and cause over-refusal,
thereby degrading model performance on benign inputs.Moreover, due to the lack of theoretical
interpretability, these methods still suffer from limited robustness and effectiveness.To better
balance safety and utility, we propose \texttt NullSteer , a null-space projected activation defense
framework.Our method constructs refusal directions within model activations through a linear
transformation: it maintains zero perturbation within the benign subspace while dynamically inducing
refusal along potentially harmful directions, thereby theoretically achieving safety enhancement
without impairing the model's general capabilities.Extensive experiments show that \texttt NullSteer
significantly reduces harmful outputs under various jailbreak attacks (average ASR reduction over
15% on MiniGPT-4) while maintaining comparable performance to the original model on general
benchmarks.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-safety|Multimodal Safety]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/4056 - Principled Steering via Null-space Projection for Jailbreak Defense in Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Xingyu, Zhu, Beier, Wang, Shuo, Fang, Junfeng, Zhao, Kesen, Zhang, Hanwang, He, Xiangnan

