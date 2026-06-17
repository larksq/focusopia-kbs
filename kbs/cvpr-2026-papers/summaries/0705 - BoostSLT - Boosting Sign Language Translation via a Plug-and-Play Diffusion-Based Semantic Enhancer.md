---
doc_type: short
full_text: sources/0705 - BoostSLT - Boosting Sign Language Translation via a Plug-and-Play Diffusion-Based Semantic Enhancer.md
---

# 0705. BoostSLT: Boosting Sign Language Translation via a Plug-and-Play Diffusion-Based Semantic Enhancer

**Source type:** CVPR 2026 accepted paper
**Paper title:** BoostSLT: Boosting Sign Language Translation via a Plug-and-Play Diffusion-Based Semantic Enhancer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_BoostSLT_Boosting_Sign_Language_Translation_via_a_Plug-and-Play_Diffusion-Based_Semantic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_BoostSLT_Boosting_Sign_Language_Translation_via_a_Plug-and-Play_Diffusion-Based_Semantic_CVPR_2026_paper.pdf

## Abstract-backed summary

Sign Language Translation (SLT) converts continuous sign videos into spoken language text, yet
current models, whether gloss-based or gloss-free, struggle with long or discourse-level inputs.
Recent architectures such as TwoStreamNetwork and CV-SLT have nearly saturated short-sentence
accuracy, but their performance degrades on long sentences and multi-sentence paragraphs. In real
scenarios such as news, interviews or daily conversations, signers naturally produce extended
signing sequences with complex contextual dependencies. Moreover, identifying precise gloss
boundaries remains a key obstacle, while gloss-based methods, though often superior, incur heavy
annotation costs. The community therefore needs a solution that mitigates gloss dependency while
preserving translation quality. We present BoostSLT, a context-aware framework for enhancing
semantic consistency over long sign sequences without gloss supervision. Instead of requiring
explicit gloss segmentation, BoostSLT introduces an Energy-Aware Temporal Segmentation (EAT-Seg)
module that dynamically partitions videos into semantically coherent fragments, followed by a
Diffusion-based Semantic Reconstruction (DSR) module that stitches and refines fragment-level
translations into globally fluent paragraphs. The framework is plug-and-play and model-agnostic,
seamlessly integrating with existing gloss-based or gloss-free pipelines across languages.
Experiments on PHOENIX-2014T, CSL-Daily, and Auslan-Daily show consistent BLEU and ROUGE-L gains,
confirming that diffusion-driven semantic reconstruction effectively bridges local accuracy and
global coherence in long-form SLT. Code is available at github.com/K1sna/BoostSLT.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0705 - BoostSLT - Boosting Sign Language Translation via a Plug-and-Play Diffusion-Based Semantic Enhancer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Changzhou, Ma, Wanlun, Tang, Xi, Hu, Kun, Wen, Sheng, Xiang, Yang

