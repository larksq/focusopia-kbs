---
doc_type: short
full_text: sources/2257 - JANUS - A Lightweight Framework for Jailbreaking Text-to-Image Models via Distribution Optimization.md
---

# 2257. JANUS: A Lightweight Framework for Jailbreaking Text-to-Image Models via Distribution Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** JANUS: A Lightweight Framework for Jailbreaking Text-to-Image Models via Distribution Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_JANUS_A_Lightweight_Framework_for_Jailbreaking_Text-to-Image_Models_via_Distribution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_JANUS_A_Lightweight_Framework_for_Jailbreaking_Text-to-Image_Models_via_Distribution_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-image (T2I) models such as Stable Diffusion and DALLE remain susceptible to generating
harmful or Not-Safe-For-Work (NSFW) content under jailbreak attacks despite deployed safety filters.
Existing jailbreak attacks either rely on proxy-loss optimization instead of the true end-to-end
objective, or depend on large-scale and costly RL-trained generators. Motivated by these
limitations, we propose JANUS , a lightweight framework that formulates jailbreak as optimizing a
structured prompt distribution under a black-box, end-to-end reward from the T2I system and its
safety filters. JANUS replaces a high-capacity generator with a low-dimensional mixing policy over
two semantically anchored prompt distributions, enabling efficient exploration while preserving the
target semantics. On modern T2I models, we outperform state-of-the-art jailbreak methods, improving
ASR-8 from 25.30% to 43.15% on Stable Diffusion 3.5 Large Turbo with consistently higher CLIP and
NSFW scores. JANUS succeeds across both open-source and commercial models. These findings expose
structural weaknesses in current T2I safety pipelines and motivate stronger, distribution-aware
defenses. Warning: This paper contains model outputs that may be offensive.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2257 - JANUS - A Lightweight Framework for Jailbreaking Text-to-Image Models via Distribution Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Haolun, He, Yu, Chen, Tailun, Shao, Shuo, Chu, Zhixuan, Zhou, Hongbin, Tao, Lan, Qin, Zhan, Ren, Kui

