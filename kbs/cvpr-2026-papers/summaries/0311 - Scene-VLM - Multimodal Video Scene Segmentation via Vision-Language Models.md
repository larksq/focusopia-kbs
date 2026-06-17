---
doc_type: short
full_text: sources/0311 - Scene-VLM - Multimodal Video Scene Segmentation via Vision-Language Models.md
---

# 0311. Scene-VLM: Multimodal Video Scene Segmentation via Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scene-VLM: Multimodal Video Scene Segmentation via Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Berman_Scene-VLM_Multimodal_Video_Scene_Segmentation_via_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Berman_Scene-VLM_Multimodal_Video_Scene_Segmentation_via_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Segmenting long-form videos into semantically coherent scenes is a fundamental task in large-scale
video understanding. Existing encoder-based methods are limited by visual-centric biases, classify
each shot in isolation without leveraging sequential dependencies, and lack both narrative
understanding and explainability. In this paper, we present Scene-VLM, the first fine-tuned
vision-language model (VLM) framework for video scene segmentation. Scene-VLM jointly processes
visual and textual cues including frames, transcriptions, and optional metadata to enable multimodal
reasoning across consecutive shots. The model generates predictions sequentially with causal
dependencies among shots and introduces a context-focus window mechanism to ensure sufficient
temporal context for each shot-level decision. In addition, we propose a scheme to extract
confidence scores from the token-level logits of the VLM, enabling controllable precision-recall
trade-offs that were previously limited to encoder-based methods. Furthermore, we demonstrate that
our model can be aligned to generate coherent natural-language rationales for its boundary decisions
through minimal targeted supervision. Our approach achieves state-of-the-art performance on standard
scene segmentation benchmarks. On MovieNet, for example, Scene-VLM yields significant improvements
of +6 AP and +13.7 F1 over the previous leading method.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0311 - Scene-VLM - Multimodal Video Scene Segmentation via Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Berman, Nimrod, Botach, Adam, Ben-Baruch, Emanuel, Hakimi, Shunit Haviv, Gendler, Asaf, Naiman, Ilan, Yosef, Erez, Kviatkovsky, Igor

