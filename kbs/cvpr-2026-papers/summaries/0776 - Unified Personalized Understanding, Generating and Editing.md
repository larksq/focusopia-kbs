---
doc_type: short
full_text: sources/0776 - Unified Personalized Understanding, Generating and Editing.md
---

# 0776. Unified Personalized Understanding, Generating and Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unified Personalized Understanding, Generating and Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhong_Unified_Personalized_Understanding_Generating_and_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_Unified_Personalized_Understanding_Generating_and_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Unified large multimodal models (LMMs) have achieved remarkable progress in general-purpose
multimodal understanding and generation. However, they still operate under a "one-size-fits-all"
paradigm and struggle to model user-specific concepts (e.g., generate a photo of \texttt \<maeve> )
in a consistent and controllable manner. Existing personalization methods typically rely on external
retrieval, which is inefficient and poorly integrated into unified multimodal pipelines. Recent
personalized unified models introduce learnable soft prompts to encode concept information, yet they
either couple understanding and generation or depend on complex multi-stage training, leading to
cross-task interference and ultimately to fuzzy or misaligned personalized knowledge.We present
OmniPersona, an end-to-end personalization framework for unified LMMs that, for the first time,
integrates personalized understanding, generation, and image editing within a single architecture.
OmniPersona introduces structurally decoupled concept tokens, allocating dedicated subspaces for
different tasks to minimize interference, and incorporates an explicit knowledge replay mechanism
that propagates personalized attribute knowledge across tasks, enabling consistent personalized
behavior.To systematically evaluate unified personalization, we propose \texttt OmniPBench ,
extending the public UnifyBench concept set with personalized editing tasks and cross-task
evaluation protocols integrating understanding, generation, and editing. Experimental results
demonstrate that OmniPersona delivers competitive and robust performance across diverse
personalization tasks. We hope OmniPersona will serve as a strong baseline and spur further research
on controllable, unified personalization.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/0776 - Unified Personalized Understanding, Generating and Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhong, Yu, Lin, Tianwei, Zhu, Ruike, Yuan, Yuqian, Zheng, Haoyu, Liang, Liang, Zhang, Wenqiao, Shao, Feifei, Li, Haoyuan, He, Wanggui, Jiang, Hao, Zhuang, Yueting

