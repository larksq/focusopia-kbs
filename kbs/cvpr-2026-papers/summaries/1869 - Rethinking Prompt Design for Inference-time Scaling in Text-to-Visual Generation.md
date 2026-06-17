---
doc_type: short
full_text: sources/1869 - Rethinking Prompt Design for Inference-time Scaling in Text-to-Visual Generation.md
---

# 1869. Rethinking Prompt Design for Inference-time Scaling in Text-to-Visual Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking Prompt Design for Inference-time Scaling in Text-to-Visual Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Rethinking_Prompt_Design_for_Inference-time_Scaling_in_Text-to-Visual_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Rethinking_Prompt_Design_for_Inference-time_Scaling_in_Text-to-Visual_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Achieving precise alignment between user intent and generated visuals remains a central challenge in
text-to-visual generation, as a single attempt often fails to produce the desired output. To handle
this, prior approaches mainly scale the visual generation process (e.g., increasing sampling steps
or seeds), but this quickly leads to a quality plateau. This limitation arises because prompt
adaptation does not scale along with the increasing population of generated samples. To address
this, we propose Prompt Redesign for Inference-time Scaling, coined PRIS, a framework that
adaptively revises the prompt during inference in response to the scaled visual generations. The
core idea of PRIS is to review the generated visuals, identify recurring failure patterns across
visuals, and redesign the prompt accordingly before regenerating the visuals with the revised
prompt. To provide precise alignment feedback for prompt revision, we introduce a new verifier,
element-level factual correction, which evaluates the alignment between prompt attributes and
generated visuals at a fine-grained level, achieving more accurate and interpretable assessments
than holistic measures. Extensive experiments on both text-to-image and text-to-video benchmarks
demonstrate the effectiveness of our approach, including a 15% gain on VBench 2.0. These results
highlight that jointly scaling prompts and visuals is key to fully leveraging scaling laws at
inference-time.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1869 - Rethinking Prompt Design for Inference-time Scaling in Text-to-Visual Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Subin, Mo, Sangwoo, Rizve, Mamshad Nayeem, Xu, Yiran, Liu, Difan, Shin, Jinwoo, Hinz, Tobias

