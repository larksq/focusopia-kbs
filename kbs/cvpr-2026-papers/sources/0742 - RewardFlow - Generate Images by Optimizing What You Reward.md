---
doc_type: source
venue: CVPR 2026
paper_index: 742
---

# 0742. RewardFlow: Generate Images by Optimizing What You Reward

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Susladkar_RewardFlow_Generate_Images_by_Optimizing_What_You_Reward_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Susladkar_RewardFlow_Generate_Images_by_Optimizing_What_You_Reward_CVPR_2026_paper.pdf
- Authors: Susladkar, Onkar, Jang, Dong-Hwan, Prakash, Tushar, Juvekar, Adheesh, Shah, Vedant, Barik, Ayush, Bashir, Nabeel, Wahed, Muntasir, Shrirao, Ritish, Lourentzou, Ismini
- Local PDF: not downloaded

## Linked summary

- [[summaries/0742 - RewardFlow - Generate Images by Optimizing What You Reward]]

## Concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]

## Abstract

RewardFlow is a zero-shot, training-free framework for text-guided image editing and generation
based on reward-guided Langevin dynamics. We steer pretrained diffusion and flow-matching models at
inference time using a diverse set of differentiable rewards, and control their influence with a
prompt-aware adaptive policy that parses the text instruction, infers edit intent, and dynamically
adjusts update steps. Our design includes a differentiable VQA-based reward for fine-grained
semantic supervision and a SAM-guided reward for precise, localized edits with minimal leakage.
Across standard image editing and compositional generation benchmarks, RewardFlow achieves
state-of-the-art zero-shot edit fidelity and compositional alignment.

