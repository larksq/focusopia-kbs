---
doc_type: short
full_text: sources/2232 - SplitFlux - Learning to Decouple Content and Style from a Single Image.md
---

# 2232. SplitFlux: Learning to Decouple Content and Style from a Single Image

**Source type:** CVPR 2026 accepted paper
**Paper title:** SplitFlux: Learning to Decouple Content and Style from a Single Image
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_SplitFlux_Learning_to_Decouple_Content_and_Style_from_a_Single_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_SplitFlux_Learning_to_Decouple_Content_and_Style_from_a_Single_CVPR_2026_paper.pdf

## Abstract-backed summary

Disentangling image content and style is essential for customized image generation. Existing
SDXL-based methods struggle to achieve high-quality results, while the recently proposed Flux model
fails to achieve effective content-style separation due to its underexplored characteristics. To
address these challenges, we conduct a systematic analysis of Flux and make two key observations:
(1) Single Stream Blocks are essential for image generation; and (2) Early single stream blocks
mainly control content, whereas later blocks govern style. Based on these insights, we propose
SplitFlux, which disentangles content and style by fine-tuning the single stream blocks via LoRA,
enabling the disentangled content to be re-embedded into new contexts. It includes two key
components: (1) Rank-Constrained Adaptation. To preserve content identity and structure, we compress
the rank and amplify the magnitude of updates within specific blocks, preventing content leakage
into style blocks. (2) Visual-Gated LoRA. We split the content LoRA into two branches with different
ranks, guided by image saliency. The high-rank branch preserves primary subject information, while
the low-rank branch encodes residual details, mitigating content overfitting and enabling seamless
re-embedding. Extensive experiments demonstrate that SplitFlux consistently outperforms
state-of-the-art methods, achieving superior content preservation and stylization quality across
diverse scenarios. The code can be accessed at https://github.com/yangyt46/SplitFlux

## Key concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]

## Source note

- [[sources/2232 - SplitFlux - Learning to Decouple Content and Style from a Single Image]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yitong, Wang, Yinglin, Wang, Changshuo, Zhang, Yongjun, Chen, Ziyang, He, Shuting

