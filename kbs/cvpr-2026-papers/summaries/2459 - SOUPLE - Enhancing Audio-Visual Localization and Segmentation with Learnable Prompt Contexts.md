---
doc_type: short
full_text: sources/2459 - SOUPLE - Enhancing Audio-Visual Localization and Segmentation with Learnable Prompt Contexts.md
---

# 2459. SOUPLE: Enhancing Audio-Visual Localization and Segmentation with Learnable Prompt Contexts

**Source type:** CVPR 2026 accepted paper
**Paper title:** SOUPLE: Enhancing Audio-Visual Localization and Segmentation with Learnable Prompt Contexts
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nguyen_SOUPLE_Enhancing_Audio-Visual_Localization_and_Segmentation_with_Learnable_Prompt_Contexts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nguyen_SOUPLE_Enhancing_Audio-Visual_Localization_and_Segmentation_with_Learnable_Prompt_Contexts_CVPR_2026_paper.pdf

## Abstract-backed summary

Large-scale pre-trained image-text models exhibit robust multimodal representation, yet applying
contrastive language-image pretraining (CLIP) to audio-visual localization remains challenging.
Replacing the classification token ([CLS]) with an audio-embedded token ([V_A])struggles to capture
semantic cues, and the prompt "a photo of a [V_A]" fails to establish meaningful connections between
audio embeddings and context tokens. To address these issues, we propose sound-aware prompt learning
(SouPLe), which replaces fixed prompts with learnable context tokens. These tokens incorporate
visual features to generate conditional context for a mask decoder, effectively bridging semantic
correspondence between audio and visual inputs. Experiments on VGGSound, SoundNet, and AVSBench
confirm that SouPLe significantly improves localization and segmentation performance.

## Key concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/visual-localization|Visual Localization]]

## Source note

- [[sources/2459 - SOUPLE - Enhancing Audio-Visual Localization and Segmentation with Learnable Prompt Contexts]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nguyen, Khanh Binh, Park, Chae Jung

