---
doc_type: short
full_text: sources/3953 - PROMPTMINER - Black-Box Prompt Stealing against Text-to-Image Generative Models via Reinforcement Learning and VLM-Guided Optimization.md
---

# 3953. PROMPTMINER: Black-Box Prompt Stealing against Text-to-Image Generative Models via Reinforcement Learning and VLM-Guided Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** PROMPTMINER: Black-Box Prompt Stealing against Text-to-Image Generative Models via Reinforcement Learning and VLM-Guided Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_PROMPTMINER_Black-Box_Prompt_Stealing_against_Text-to-Image_Generative_Models_via_Reinforcement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_PROMPTMINER_Black-Box_Prompt_Stealing_against_Text-to-Image_Generative_Models_via_Reinforcement_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-image (T2I) generative models such as Stable Diffusion and FLUX can synthesize realistic,
high-quality images directly from textual prompts. The resulting image quality depends critically on
well-crafted prompts that specify both subjects and stylistic modifiers, which have become valuable
digital assets. However, the rising value and ubiquity of high-quality prompts expose them to
security and intellectual-property risks. One key threat is the prompt stealing attack, i.e., the
task of recovering the textual prompt that generated a given image. Prompt stealing enables
unauthorized extraction and reuse of carefully engineered prompts, yet it can also support
beneficial applications such as data attribution, model provenance analysis, and watermarking
validation. Existing approaches often assume white-box gradient access, require large-scale labeled
datasets for supervised training, or rely solely on captioning without explicit optimization,
limiting their practicality and adaptability. To address these challenges, we propose PROMPTMINER, a
black-box prompt stealing framework that decouples the task into two phases: (1) a reinforcement
learning-based optimization phase to reconstruct the primary subject, and (2) a VLM-guided search
phase to recover stylistic modifiers. Experiments across multiple datasets and diffusion backbones
demonstrate that PROMPTMINER achieves superior results, with CLIP similarity up to 0.958 and textual
alignment with SBERT up to 0.751, surpassing all baselines. Even when applied to in-the-wild images
with unknown generators, it outperforms the strongest baseline by 7.5% in CLIP similarity,
demonstrating better generalization. Finally, PROMPTMINER maintains strong performance under
defensive perturbations, highlighting remarkable robustness.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3953 - PROMPTMINER - Black-Box Prompt Stealing against Text-to-Image Generative Models via Reinforcement Learning and VLM-Guided Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Mingzhe, Zhang, Renhao, Wen, Zhiyang, Pan, Siqi, da Silva, Bruno Castro, Zhai, Juan, Ma, Shiqing

