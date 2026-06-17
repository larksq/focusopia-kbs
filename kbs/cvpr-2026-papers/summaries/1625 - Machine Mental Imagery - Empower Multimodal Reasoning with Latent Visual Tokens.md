---
doc_type: short
full_text: sources/1625 - Machine Mental Imagery - Empower Multimodal Reasoning with Latent Visual Tokens.md
---

# 1625. Machine Mental Imagery: Empower Multimodal Reasoning with Latent Visual Tokens

**Source type:** CVPR 2026 accepted paper
**Paper title:** Machine Mental Imagery: Empower Multimodal Reasoning with Latent Visual Tokens
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Machine_Mental_Imagery_Empower_Multimodal_Reasoning_with_Latent_Visual_Tokens_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Machine_Mental_Imagery_Empower_Multimodal_Reasoning_with_Latent_Visual_Tokens_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLMs) excel at multimodal understanding, yet their text-only decoding forces
them to verbalize visual reasoning, limiting performance on tasks that demand visual imagination.
Recent attempts train VLMs to render explicit images, but the heavy image-generation pre-training
often hinders the reasoning ability. Inspired by the way humans reason with mental imagery--the
internal construction and manipulation of visual cues--we investigate whether VLMs can reason
through interleaved multimodal trajectories without producing explicit images. To this end, we
present a Machine Mental Imagery framework, dubbed as "Mirage", which augments VLM decoding with
latent visual tokens alongside ordinary text. Concretely, whenever the model chooses to "think
visually", it recasts its hidden states as next tokens, thereby continuing a multimodal trajectory
without generating pixel-level images. Begin by supervising the latent tokens through distillation
from ground-truth image embeddings, we then switch to text-only supervision to make the latent
trajectory align tightly with the task objective. A subsequent reinforcement learning stage further
enhances the multimodal reasoning capability. Experiments on diverse benchmarks demonstrate that
\Model unlocks stronger multimodal reasoning without explicit image generation.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/1625 - Machine Mental Imagery - Empower Multimodal Reasoning with Latent Visual Tokens]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Zeyuan, Yu, Xueyang, Chen, Delin, Shen, Maohao, Gan, Chuang

