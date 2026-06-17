---
doc_type: short
full_text: sources/2290 - Towards Robust Multimodal Large Language Models Against Jailbreak Attacks.md
---

# 2290. Towards Robust Multimodal Large Language Models Against Jailbreak Attacks

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Robust Multimodal Large Language Models Against Jailbreak Attacks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yin_Towards_Robust_Multimodal_Large_Language_Models_Against_Jailbreak_Attacks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_Towards_Robust_Multimodal_Large_Language_Models_Against_Jailbreak_Attacks_CVPR_2026_paper.pdf

## Abstract-backed summary

While multimodal large language models (MLLMs) have achieved remarkable success in recent
advancements, their susceptibility to jailbreak attacks has come to light. In such attacks,
adversaries exploit carefully crafted prompts to coerce models into generating harmful or
undesirable content. Existing defense mechanisms often rely on external inference steps or safety
alignment training, both of which are less effective and impractical when facing sophisticated
adversarial perturbations in white-box scenarios. To address these challenges and bolster MLLM
robustness, we introduce SAFEMLLM by adopting an adversarial training framework that alternates
between an attack step for generating adversarial noise and a model updating step. At the attack
step, SAFEMLLM generates adversarial perturbations through a newly proposed contrastive embedding
attack (CoE-Attack), which optimizes token embeddings under a contrastive objective. SAFEMLLM then
updates model parameters to neutralize the perturbation effects while preserving model utility on
benign inputs. We evaluate SAFEMLLM across multiple MLLMs and six jailbreak methods spanning
multiple modalities. Experimental results show that SAFEMLLM effectively defends against diverse
attacks, maintaining robust performance and utilities.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/safety-alignment|Safety Alignment]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2290 - Towards Robust Multimodal Large Language Models Against Jailbreak Attacks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yin, Ziyi, Cao, Yuanpu, Liu, Han, Wang, Ting, Chen, Jinghui, Ma, Fenglong

