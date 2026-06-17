---
doc_type: source
venue: CVPR 2026
paper_index: 2858
---

# 2858. IAG: Input-aware Backdoor Attack on VLM-based Visual Grounding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_IAG_Input-aware_Backdoor_Attack_on_VLM-based_Visual_Grounding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_IAG_Input-aware_Backdoor_Attack_on_VLM-based_Visual_Grounding_CVPR_2026_paper.pdf
- Authors: Li, Junxian, Xu, Beining, Chen, Simin, Li, Jiatong, Lei, Jingdi, Zhao, Haodong, Zhang, Di
- Local PDF: not downloaded

## Linked summary

- [[summaries/2858 - IAG - Input-aware Backdoor Attack on VLM-based Visual Grounding]]

## Concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/backdoor-attacks|Backdoor Attacks]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

Recent advances in vision-language models (VLMs) have significantly enhanced the visual grounding
task, which involves locating objects in an image based on natural language queries. Despite these
advancements, the security of VLM-based grounding systems has not been thoroughly investigated. This
paper reveals a novel and realistic vulnerability: the first multi-target backdoor attack on
VLM-based visual grounding. Unlike prior attacks that rely on static triggers or fixed targets, we
propose IAG, a method that dynamically generates input-aware, text-guided triggers conditioned on
any specified target object description to execute the attack. This is achieved through a
text-conditioned UNet that embeds imperceptible target semantic cues into visual inputs while
preserving normal grounding performance on benign samples. We further develop a joint training
objective that balances language capability with perceptual reconstruction to ensure
imperceptibility, effectiveness, and stealth. Extensive experiments on multiple VLMs (e.g., LLaVA,
InternVL, Ferret) and benchmarks (RefCOCO, RefCOCO+, RefCOCOg, Flickr30k Entities, and ShowUI)
demonstrate that IAG achieves the best ASRs compared with other baselines on almost all settings
without compromising clean accuracy, maintaining robustness against existing defenses, and
exhibiting transferability across datasets and models. These findings underscore critical security
risks in grounding-capable VLMs and highlight the need for further research on trustworthy
multimodal understanding. Code is in the supplementary material.

