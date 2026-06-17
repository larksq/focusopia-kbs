---
doc_type: short
full_text: sources/0036 - RetouchIQ - MLLM Agents for Instruction-Based Image Retouching with Generalist Reward.md
---

# 0036. RetouchIQ: MLLM Agents for Instruction-Based Image Retouching with Generalist Reward

**Source type:** CVPR 2026 accepted paper
**Paper title:** RetouchIQ: MLLM Agents for Instruction-Based Image Retouching with Generalist Reward
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_RetouchIQ_MLLM_Agents_for_Instruction-Based_Image_Retouching_with_Generalist_Reward_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_RetouchIQ_MLLM_Agents_for_Instruction-Based_Image_Retouching_with_Generalist_Reward_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in multimodal large language models (MLLMs) have shown great potential for extending
vision-language reasoning to professional tool-based image editing, enabling intuitive and creative
editing. A promising direction is to use reinforcement learning (RL) to enable MLLMs to reason about
and execute optimal tool-use plans within professional image-editing software. However, training
remains challenging due to the lack of reliable, verifiable reward signals that can reflect the
inherently subjective nature of creative editing. In this work, we introduce RetouchIQ, a framework
that performs instruction-based executable image editing through MLLM agents guided by a generalist
reward model. RetouchIQ interprets user-specified editing intentions and generates corresponding,
executable Lightroom adjustments, bridging high-level aesthetic goals with precise parameter
control. To move beyond conventional, rule-based rewards that compute similarity against a fixed
reference image using handcrafted metrics, we propose a generalist reward model, an RL fine-tuned
MLLM that evaluates edited results through a set of generated metrics on a case-by-case basis. Then,
the reward model provides scalar feedback through multimodal reasoning, enabling reinforcement
learning with high-quality, instruction-consistent gradients. We curate an extended dataset with
190k instruction-reasoning pairs and establish a new benchmark for instruction-based image editing.
Experiments show that RetouchIQ substantially improves both semantic consistency and perceptual
quality over previous MLLM-based and diffusion-based editing systems. Our findings demonstrate the
potential of generalist reward-driven MLLM agents as flexible, explainable, and executable
assistants for professional image editing.

## Key concepts

- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]

## Source note

- [[sources/0036 - RetouchIQ - MLLM Agents for Instruction-Based Image Retouching with Generalist Reward]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Qiucheng, Shi, Jing, Jenni, Simon, Kafle, Kushal, Wang, Tianyu, Chang, Shiyu, Zhao, Handong

