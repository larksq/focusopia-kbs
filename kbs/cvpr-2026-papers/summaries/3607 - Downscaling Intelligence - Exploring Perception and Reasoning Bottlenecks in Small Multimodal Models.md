---
doc_type: short
full_text: sources/3607 - Downscaling Intelligence - Exploring Perception and Reasoning Bottlenecks in Small Multimodal Models.md
---

# 3607. Downscaling Intelligence: Exploring Perception and Reasoning Bottlenecks in Small Multimodal Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Downscaling Intelligence: Exploring Perception and Reasoning Bottlenecks in Small Multimodal Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Endo_Downscaling_Intelligence_Exploring_Perception_and_Reasoning_Bottlenecks_in_Small_Multimodal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Endo_Downscaling_Intelligence_Exploring_Perception_and_Reasoning_Bottlenecks_in_Small_Multimodal_CVPR_2026_paper.pdf

## Abstract-backed summary

Scaling up multimodal models has enabled remarkable advances in visual understanding and reasoning,
but practical demands call for smaller, efficient systems. In this work, we conduct a principled
analysis of downscaling intelligence in multimodal models, examining how reduced large language
model (LLM) capacity affects multimodal capabilities. Our initial findings reveal an interesting
trend: LLM downscaling disproportionately affects visual capabilities, rather than abilities
inherited from the LLM. We then examine whether this drop mainly reflects the expected decline in
visual reasoning or a more fundamental loss of perceptual abilities. Isolating the effect of LLM
downscaling on perception, we find performance still drops sharply, often matching or exceeding the
impact on reasoning. To address this bottleneck, we introduce visual extraction tuning, which
explicitly trains the model to extract instruction-relevant visual details consistently across
tasks. With these extracted visual details, we then apply step-by-step reasoning to generate
answers. Together, these components form our Extract+Think approach, setting a new standard for
efficiency and performance in this space.

## Key concepts

- [[concepts/multimodal-chain-of-thought-reasoning|Multimodal Chain-of-Thought Reasoning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/3607 - Downscaling Intelligence - Exploring Perception and Reasoning Bottlenecks in Small Multimodal Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Endo, Mark, Yeung-Levy, Serena

