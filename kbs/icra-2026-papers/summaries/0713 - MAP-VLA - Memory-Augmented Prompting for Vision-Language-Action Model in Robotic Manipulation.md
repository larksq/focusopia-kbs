---
doc_type: short
full_text: sources/0713 - MAP-VLA - Memory-Augmented Prompting for Vision-Language-Action Model in Robotic Manipulation.md
---

# 0713. MAP-VLA: Memory-Augmented Prompting for Vision-Language-Action Model in Robotic Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MAP-VLA: Memory-Augmented Prompting for Vision-Language-Action Model in Robotic Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.09516v1
- PDF: https://arxiv.org/pdf/2511.09516v1

## Abstract-backed summary

Pre-trained Vision-Language-Action (VLA) models have achieved remarkable success in improving
robustness and generalization for end-to-end robotic manipulation. However, these models struggle
with long-horizon tasks due to their lack of memory and reliance solely on immediate sensory inputs.
To address this limitation, we propose Memory-Augmented Prompting for Vision-Language-Action model
(MAP-VLA), a novel framework that empowers pre-trained VLA models with demonstration-derived memory
prompts to augment action generation for long-horizon robotic manipulation tasks. To achieve this,
MAP-VLA first constructs a memory library from historical demonstrations, where each memory unit
captures information about a specific stage of a task. These memory units are implemented as
learnable soft prompts optimized through prompt tuning. Then, during real-time task execution,
MAP-VLA retrieves relevant memory through trajectory similarity matching and dynamically integrates
it into the VLA model for augmented action generation. Importantly, this prompt tuning and retrieval
augmentation approach operates as a plug-and-play module for a frozen VLA model, offering a
lightweight and flexible solution to improve task performance. Experimental results show that
MAP-VLA delivers up to 7.0% absolute performance gains in the simulation benchmark and 25.0% on real
robot evaluations for long-horizon tasks, surpassing the current state-of-the-art methods.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0713 - MAP-VLA - Memory-Augmented Prompting for Vision-Language-Action Model in Robotic Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Runhao Li, Wenkai Guo, Zhenyu Wu, Changyuan Wang, Haoyuan Deng, Zhenyu Weng, Yap-Peng Tan, Ziwei Wang

