---
doc_type: short
full_text: sources/0379 - HiCoGen - Hierarchical Compositional Text-to-Image Generation in Diffusion Models via Reinforcement Learning.md
---

# 0379. HiCoGen: Hierarchical Compositional Text-to-Image Generation in Diffusion Models via Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** HiCoGen: Hierarchical Compositional Text-to-Image Generation in Diffusion Models via Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_HiCoGen_Hierarchical_Compositional_Text-to-Image_Generation_in_Diffusion_Models_via_Reinforcement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_HiCoGen_Hierarchical_Compositional_Text-to-Image_Generation_in_Diffusion_Models_via_Reinforcement_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in diffusion models have demonstrated impressive capability in generating
high-quality images for simple prompts. However, when confronted with complex prompts involving
multiple objects and hierarchical structures, existing models struggle to accurately follow
instructions, leading to issues such as concept omission, confusion, and poor compositionality. To
address these limitations, we propose a Hierarchical Compositional Generative framework (HiCoGen)
built upon a novel Chain of Synthesis (CoS) paradigm. Instead of monolithic generation, HiCoGen
first leverages a Large Language Model (LLM) to decompose complex prompts into minimal semantic
units. It then synthesizes these units iteratively, where the image generated in each step provides
crucial visual context for the next, ensuring all textual concepts are faithfully constructed into
the final scene. To further optimize this process, we introduce a reinforcement learning (RL)
framework. Crucially, we identify that the limited exploration of standard diffusion samplers
hinders effective RL. We theoretically prove that sample diversity is maximized by concentrating
stochasticity in the early generation stages and, based on this insight, propose a novel Decaying
Stochasticity Schedule to enhance exploration. Our RL algorithm is then guided by a hierarchical
reward mechanism that jointly evaluates the image at the global, subject, and relationship levels.
We also construct HiCoPrompt, a new text-to-image benchmark with hierarchical prompts for rigorous
evaluation. Experiments show our approach significantly outperforms existing methods in both concept
coverage and compositional accuracy.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0379 - HiCoGen - Hierarchical Compositional Text-to-Image Generation in Diffusion Models via Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Hongji, Zhou, Yucheng, Han, Wencheng, Tao, Runzhou, Qiu, Zhongying, Yang, Jianfei, Shen, Jianbing

