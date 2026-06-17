---
doc_type: short
full_text: sources/2898 - Explaining CLIP Zero-shot Predictions Through Concepts.md
---

# 2898. Explaining CLIP Zero-shot Predictions Through Concepts

**Source type:** CVPR 2026 accepted paper
**Paper title:** Explaining CLIP Zero-shot Predictions Through Concepts
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ozdemir_Explaining_CLIP_Zero-shot_Predictions_Through_Concepts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ozdemir_Explaining_CLIP_Zero-shot_Predictions_Through_Concepts_CVPR_2026_paper.pdf

## Abstract-backed summary

Large-scale vision-language models such as CLIP have achieved remarkable success in zero-shot image
recognition, yet their predictions remain largely opaque to human understanding. In contrast,
Concept Bottleneck Models provide interpretable intermediate representations by reasoning through
human-defined concepts, but they rely on concept supervision and lack the ability to generalize to
unseen classes. We introduce EZPC that bridges these two paradigms by explaining CLIP's zero-shot
predictions through human-understandable concepts. Our method projects CLIP's joint image-text
embeddings into a concept space learned from language descriptions, enabling faithful and
transparent explanations without additional supervision. The model learns this projection via a
combination of alignment and reconstruction objectives, ensuring that concept activations preserve
CLIP's semantic structure while remaining interpretable. Extensive experiments on five benchmark
datasets, CIFAR-100, CUB-200-2011, Places365, ImageNet-100, and ImageNet-1k, demonstrate that our
approach maintains CLIP's strong zero-shot classification accuracy while providing meaningful
concept-level explanations. By grounding open-vocabulary predictions in explicit semantic concepts,
our method offers a principled step toward interpretable and trustworthy vision-language models.
Code is available at https://github.com/oonat/ezpc.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/concept-bottleneck-models|Concept Bottleneck Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2898 - Explaining CLIP Zero-shot Predictions Through Concepts]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ozdemir, Onat, Christensen, Anders, Alaniz, Stephan, Akata, Zeynep, Akbas, Emre

