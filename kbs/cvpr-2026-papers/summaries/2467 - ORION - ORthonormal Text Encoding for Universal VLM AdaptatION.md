---
doc_type: short
full_text: sources/2467 - ORION - ORthonormal Text Encoding for Universal VLM AdaptatION.md
---

# 2467. ORION: ORthonormal Text Encoding for Universal VLM AdaptatION

**Source type:** CVPR 2026 accepted paper
**Paper title:** ORION: ORthonormal Text Encoding for Universal VLM AdaptatION
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chakraborty_ORION_ORthonormal_Text_Encoding_for_Universal_VLM_AdaptatION_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chakraborty_ORION_ORthonormal_Text_Encoding_for_Universal_VLM_AdaptatION_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLMs) have demonstrated remarkable generalization across diverse tasks, yet
their performance remains constrained by the quality and geometry of the textual prototypes used to
represent classes. Standard zero-shot classifiers, derived from frozen text encoders and handcrafted
prompts, may yield correlated or weakly separated embeddings that limit task-specific
discriminability. We introduce ORION, a text encoder fine-tuning framework that improves pretrained
VLMs using only class names. Our method optimizes, via low-rank adaptation, a novel loss integrating
two terms, one promoting pairwise orthogonality between the textual representations of the classes
of a given task and the other penalizing deviations from the initial class prototypes. Furthermore,
we provide a probabilistic interpretation of our orthogonality penalty, connecting it to the general
maximum likelihood estimation (MLE) principle via Huygens' theorem. We report extensive experiments
on 11 benchmarks and three large VLM backbones, showing that the refined textual embeddings yield
powerful replacements for the standard CLIP prototypes. Added as plug-and-play module on top of
various state-of-the-art methods, and across different prediction settings (zero-shot, few-shot and
test-time adaptation), ORION improves the performance consistently and significantly.

## Key concepts

- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2467 - ORION - ORthonormal Text Encoding for Universal VLM AdaptatION]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chakraborty, Omprakash, Dolz, Jose, Ben Ayed, Ismail

