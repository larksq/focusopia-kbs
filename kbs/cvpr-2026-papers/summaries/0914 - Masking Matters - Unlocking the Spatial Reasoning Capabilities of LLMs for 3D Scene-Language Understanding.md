---
doc_type: short
full_text: sources/0914 - Masking Matters - Unlocking the Spatial Reasoning Capabilities of LLMs for 3D Scene-Language Understanding.md
---

# 0914. Masking Matters: Unlocking the Spatial Reasoning Capabilities of LLMs for 3D Scene-Language Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Masking Matters: Unlocking the Spatial Reasoning Capabilities of LLMs for 3D Scene-Language Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jeon_Masking_Matters_Unlocking_the_Spatial_Reasoning_Capabilities_of_LLMs_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jeon_Masking_Matters_Unlocking_the_Spatial_Reasoning_Capabilities_of_LLMs_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in 3D scene-language understanding have leveraged Large Language Models (LLMs) for
3D reasoning by transferring their general reasoning ability to 3D multi-modal contexts. However,
existing methods typically adopt standard decoders from language modeling, which rely on a causal
attention mask. This design introduces two fundamental conflicts in 3D scene understanding:
sequential bias among order-agnostic 3D objects and restricted object-instruction attention,
hindering task-specific reasoning. To overcome these limitations, we propose 3D Spatial Language
Instruction Mask (3D-SLIM), an effective masking strategy that replaces the causal mask with an
adaptive attention mask tailored to the spatial structure of 3D scenes. Our 3D-SLIM introduces two
key components: a Geometry-adaptive Mask that constrains attention based on spatial density rather
than token order, and an Instruction-aware Mask that enables object tokens to directly access
instruction context. This design allows the model to process objects based on their spatial
relationships while being guided by the user's task. 3D-SLIM is simple, requires no architectural
modifications, and adds no extra parameters, yet it yields substantial performance improvements
across diverse 3D scene-language tasks. Extensive experiments across multiple benchmarks and LLM
baselines validate its effectiveness and underscore the critical role of decoder design in 3D
multi-modal reasoning.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0914 - Masking Matters - Unlocking the Spatial Reasoning Capabilities of LLMs for 3D Scene-Language Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jeon, Yerim, Lee, Miso, Moon, WonJun, Heo, Jae-Pil

