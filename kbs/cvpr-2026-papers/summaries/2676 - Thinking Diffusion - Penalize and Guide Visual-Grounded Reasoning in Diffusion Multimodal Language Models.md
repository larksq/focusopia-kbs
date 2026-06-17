---
doc_type: short
full_text: sources/2676 - Thinking Diffusion - Penalize and Guide Visual-Grounded Reasoning in Diffusion Multimodal Language Models.md
---

# 2676. Thinking Diffusion: Penalize and Guide Visual-Grounded Reasoning in Diffusion Multimodal Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Thinking Diffusion: Penalize and Guide Visual-Grounded Reasoning in Diffusion Multimodal Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Thinking_Diffusion_Penalize_and_Guide_Visual-Grounded_Reasoning_in_Diffusion_Multimodal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Thinking_Diffusion_Penalize_and_Guide_Visual-Grounded_Reasoning_in_Diffusion_Multimodal_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion large language models (dLLMs) are emerging as promising alternatives to autoregressive
(AR) LLMs. Recently, this paradigm has been extended to multimodal tasks, leading to the development
of diffusion multimodal large language models (dMLLMs). These models are expected to retain the
reasoning capabilities of LLMs while enabling faster inference through parallel generation. However,
when combined with Chain-of-Thought (CoT) reasoning, dMLLMs exhibit two critical issues.First, we
observe that dMLLMs often generate the final answer token at a very early timestep. This trend
indicates that the model determines the answer before sufficient reasoning, leading to degraded
reasoning performance. Second, during the initial timesteps, dMLLMs show minimal dependency on
visual prompts, exhibiting a fundamentally different pattern of visual information utilization
compared to AR vision-language models. In summary, these findings indicate that dMLLMs tend to
generate premature final answers without sufficiently grounding on visual inputs.To address these
limitations, we propose Position & Step Penalty (PSP) and Visual Reasoning Guidance (VRG). PSP
penalizes tokens in later positions during early timesteps, delaying premature answer generation and
encouraging progressive reasoning across timesteps. VRG, inspired by the classifier-free guidance,
amplifies visual grounding signals to enhance the model's alignment with visual evidence.Extensive
experiments across various dMLLMs demonstrate that our method achieves up to 7.5% higher accuracy
while delivering more than 3x speedup compared to reasoning with four times more diffusion steps.
Our code will be released after publication.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/2676 - Thinking Diffusion - Penalize and Guide Visual-Grounded Reasoning in Diffusion Multimodal Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Keuntae, Kang, Mingyu, Choi, Yong Suk

