---
doc_type: short
full_text: sources/3393 - ACoT-VLA - Action Chain-of-Thought for Vision-Language-Action Models.md
---

# 3393. ACoT-VLA: Action Chain-of-Thought for Vision-Language-Action Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** ACoT-VLA: Action Chain-of-Thought for Vision-Language-Action Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhong_ACoT-VLA_Action_Chain-of-Thought_for_Vision-Language-Action_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_ACoT-VLA_Action_Chain-of-Thought_for_Vision-Language-Action_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action models have emerged as essential generalist robot policies for diverse
manipulation tasks, conventionally relying on directly translating multimodal inputs into actions
via Vision-Language Model embeddings. Recent advancements have introduced explicit intermediary
reasoning--such as sub-task prediction (language) or goal image synthesis (vision)--to guide action
generation. However, these intermediate reasoning are often indirect and inherently limited in their
capacity to convey the full, granular information required for precise action execution. Instead, we
posit that the most effective form of reasoning is one that deliberates directly in the action
space. We introduce Action Chain-of-Thought (ACoT), a paradigm where the reasoning process itself is
formulated as a structured sequence of coarse action intents that guide the final policy. In this
paper, we propose ACoT-VLA, a novel architecture that materializes the ACoT paradigm. Specifically,
we introduce two complementary components: an Explicit Action Reasoner (EAR) and Implicit Action
Reasoner (IAR). The former proposes coarse reference trajectories as explicit action-level reasoning
steps, while the latter extracts latent action priors from internal representations of multimodal
input, co-forming an ACoT that conditions the downstream action head to enable grounded policy
learning. Extensive experiments in real-world and simulation environments demonstrate the
superiority of our proposed method. Code is available at: https://github.com/AgibotTech/ACoT-VLA.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3393 - ACoT-VLA - Action Chain-of-Thought for Vision-Language-Action Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhong, Linqing, Liu, Yi, Wei, Yifei, Xiong, Ziyu, Liu, Si, Ren, Guanghui

