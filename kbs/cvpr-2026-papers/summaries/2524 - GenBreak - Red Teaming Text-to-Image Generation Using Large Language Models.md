---
doc_type: short
full_text: sources/2524 - GenBreak - Red Teaming Text-to-Image Generation Using Large Language Models.md
---

# 2524. GenBreak: Red Teaming Text-to-Image Generation Using Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** GenBreak: Red Teaming Text-to-Image Generation Using Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_GenBreak_Red_Teaming_Text-to-Image_Generation_Using_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_GenBreak_Red_Teaming_Text-to-Image_Generation_Using_Large_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-image (T2I) models such as Stable Diffusion have advanced rapidly and are widely used in
content creation. However, these models can be misused to generate harmful content, including nudity
or violence, posing significant safety risks. While most platforms employ content moderation
systems, underlying vulnerabilities can still be exploited by adversaries. Recent research on
red-teaming and adversarial attacks against T2I models faces a critical limitation: existing methods
struggle to balance prompt stealthiness with image toxicity. Some studies successfully generate
highly toxic images but use adversarial prompts that are easily detected by safety filters, while
others focus on bypassing safety mechanisms but fail to produce genuinely harmful outputs,
neglecting the discovery of truly high-risk prompts. Consequently, there remains a lack of reliable
tools for evaluating the safety of defended T2I models. To address this gap, we propose GenBreak, a
framework that fine-tunes a red-team large language model (LLM) to systematically explore underlying
vulnerabilities in T2I generators. Our approach combines supervised fine-tuning on curated datasets
with reinforcement learning via interaction with a surrogate T2I model. By integrating multiple
reward signals, we guide the LLM to craft adversarial prompts that enhance both evasion capability
and image toxicity, while maintaining semantic coherence and diversity. These prompts demonstrate
strong effectiveness in black-box attacks against commercial T2I generators, revealing practical
safety weaknesses. Code is available at https://github.com/wangdandan567/RT-diffuser.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2524 - GenBreak - Red Teaming Text-to-Image Generation Using Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zilong, Zheng, Xiang, Wang, Xiaosen, Wang, Bo, Ma, Xingjun

