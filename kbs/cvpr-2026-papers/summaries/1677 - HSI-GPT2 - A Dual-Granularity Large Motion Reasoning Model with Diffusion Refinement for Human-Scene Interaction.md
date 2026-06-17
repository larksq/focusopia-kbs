---
doc_type: short
full_text: sources/1677 - HSI-GPT2 - A Dual-Granularity Large Motion Reasoning Model with Diffusion Refinement for Human-Scene Interaction.md
---

# 1677. HSI-GPT2: A Dual-Granularity Large Motion Reasoning Model with Diffusion Refinement for Human-Scene Interaction

**Source type:** CVPR 2026 accepted paper
**Paper title:** HSI-GPT2: A Dual-Granularity Large Motion Reasoning Model with Diffusion Refinement for Human-Scene Interaction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_HSI-GPT2_A_Dual-Granularity_Large_Motion_Reasoning_Model_with_Diffusion_Refinement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_HSI-GPT2_A_Dual-Granularity_Large_Motion_Reasoning_Model_with_Diffusion_Refinement_CVPR_2026_paper.pdf

## Abstract-backed summary

Unified interpreting and synthesizing human behaviors within 3D environments is vital for advancing
spatial intelligence and humanoid robotics. Despite recent advancements (e.g., HSI-GPT), two
fundamental capabilities expected of a unified model--understanding and generation--still lag behind
specialist models. This is primarily due to 1) single-granularity codebook overemphasizes
low-frequency motion details while neglecting motion semantics, 2) limited decoding capacity of the
motion detokenizer which restricts the fidelity of human-scene interactions, 3) only relying on
supervised fine-tuning (SFT) failing to capture high-level motion semantics and logical reasoning
with an end-to-end mapping. To this issue, we develop HSI-GPT2--a reasoning-enhanced,
dual-granularity motion-representational large Scene-Motion-Language model, powered by reinforcement
learning (RL) with Chain-of-Thought (CoT) reasoning. First, HSI-GPT2 introduces a Dual-granularity
Motion Tokenizer, DMoTok, which jointly preserves both fine-grained motion details and text-aligned
motion semantics for various HSI-related tasks. Further, a motion diffusion decoder functions as a
motion detokenizer, translating deep semantics and detailed features of LLMs into physically
grounded human motions. Finally, we curate a Motion Chain-of-Thought (MoCoT) data engine and extend
a Group Relative Policy Optimization (GRPO) paradigm to execute long-horizon and compositionallyrich
commands. Results on standard HSI benchmarks confirm the clear superiority of HSI-GPT2 in enhancing
interaction quality, semantic alignment, behavioral diversity, and generalization to unseen 3D
scenes.

## Key concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/1677 - HSI-GPT2 - A Dual-Granularity Large Motion Reasoning Model with Diffusion Refinement for Human-Scene Interaction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yuan, Li, Xiang, Li, Yali, Hou, Xuege, Wang, Shengjin

