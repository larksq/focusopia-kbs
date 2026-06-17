---
doc_type: short
full_text: sources/1944 - Mostly Text, Smart Visuals - Asymmetric Text-Visual Pruning for Large Vision-Language Models.md
---

# 1944. Mostly Text, Smart Visuals: Asymmetric Text-Visual Pruning for Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mostly Text, Smart Visuals: Asymmetric Text-Visual Pruning for Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Mostly_Text_Smart_Visuals_Asymmetric_Text-Visual_Pruning_for_Large_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Mostly_Text_Smart_Visuals_Asymmetric_Text-Visual_Pruning_for_Large_Vision-Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Network pruning is an effective technique for enabling lightweight Large Vision-Language Models
(LVLMs), which primarily incorporates both weights and activations into the importance metric.
However, existing efforts typically process calibration data from different modalities in a unified
manner, overlooking modality-specific behaviors. This raises a critical challenge: how to address
the divergent behaviors of textual and visual tokens for accurate pruning of LVLMs. To this end, we
systematically investigate the sensitivity of visual and textual tokens to the pruning operation by
decoupling their corresponding weights, revealing that: (i) the textual pathway should be calibrated
via text tokens, since it exhibits higher sensitivity than the visual pathway; (ii) the visual
pathway exhibits high redundancy, permitting even 50% sparsity. Motivated by these insights, we
propose a simple yet effective Asymmetric Text-Visual Weight Pruning method for LVLMs, dubbed
ATV-Pruning, which establishes the importance metric for accurate weight pruning by selecting the
informative tokens from both textual and visual pathways. Specifically, ATV-Pruning integrates two
primary innovations: first, a calibration pool is adaptively constructed by drawing on all textual
tokens and a subset of visual tokens; second, we devise a layer-adaptive selection strategy to yield
important visual tokens. Finally, extensive experiments across standard multimodal benchmarks verify
the superiority of our ATV-Pruning over state-of-the-art methods.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/1944 - Mostly Text, Smart Visuals - Asymmetric Text-Visual Pruning for Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Sijie, Qian, Biao, Han, Jungong

