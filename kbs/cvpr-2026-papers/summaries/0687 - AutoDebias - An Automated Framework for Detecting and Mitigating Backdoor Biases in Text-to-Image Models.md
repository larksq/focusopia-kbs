---
doc_type: short
full_text: sources/0687 - AutoDebias - An Automated Framework for Detecting and Mitigating Backdoor Biases in Text-to-Image Models.md
---

# 0687. AutoDebias: An Automated Framework for Detecting and Mitigating Backdoor Biases in Text-to-Image Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** AutoDebias: An Automated Framework for Detecting and Mitigating Backdoor Biases in Text-to-Image Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_AutoDebias_An_Automated_Framework_for_Detecting_and_Mitigating_Backdoor_Biases_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_AutoDebias_An_Automated_Framework_for_Detecting_and_Mitigating_Backdoor_Biases_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-Image (T2I) models generate high-quality images but are vulnerable to malicious backdoor
attacks that inject harmful biases (e.g., trigger-activated gender or racial stereotypes). Existing
debiasing methods, often designed for natural statistical biases, struggle with these deliberate and
subtle injected attacks. We propose AutoDebias, a framework that automatically identifies and
mitigates these malicious biases in T2I models without prior knowledge of the specific attack
vectors. Specifically, AutoDebias leverages vision-language models to detect trigger-activated
visual patterns and constructs neutralization guides by generating counter-prompts. These guides
drive a CLIP-guided training process that breaks the harmful associations while preserving the
original model's image quality and diversity. Unlike methods designed for natural bias, AutoDebias
effectively addresses subtle, injected stereotypes and multiple interacting attacks. We evaluate the
framework on a new benchmark covering 17 distinct backdoor attack scenarios, including challenging
cases where multiple backdoors co-exist. AutoDebias detects malicious patterns with 91.6% accuracy
and reduces the backdoor success rate from 90% to negligible levels, while preserving the visual
fidelity of the original model.

## Key concepts

- [[concepts/backdoor-attacks|Backdoor Attacks]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0687 - AutoDebias - An Automated Framework for Detecting and Mitigating Backdoor Biases in Text-to-Image Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Hongyi, Rahman, Mohammad Mahdinur, Dong, MingKang, Pu, Muxin, Aloqaily, Moayad, Li, Jie, Li, Xinfeng, Shen, Jialie, Qiu, Meikang, Wen, Qingsong

