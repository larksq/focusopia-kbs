---
doc_type: short
full_text: sources/4063 - EditMGT - Unleashing Potentials of Masked Generative Transformers in Image Editing.md
---

# 4063. EditMGT: Unleashing Potentials of Masked Generative Transformers in Image Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** EditMGT: Unleashing Potentials of Masked Generative Transformers in Image Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chow_EditMGT_Unleashing_Potentials_of_Masked_Generative_Transformers_in_Image_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chow_EditMGT_Unleashing_Potentials_of_Masked_Generative_Transformers_in_Image_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in diffusion models (DMs) have achieved exceptional visual quality in image editing
tasks. However, the global denoising dynamics of DMs inherently conflate local editing targets with
the full-image context, leading to unintended modifications in non-target regions. In this paper, we
shift our attention beyond DMs and turn to Masked Generative Transformers (MGTs) as an alternative
approach to tackle this challenge. By predicting multiple masked tokens rather than holistic
refinement, MGTs exhibit a localized decoding paradigm that endows them with the inherent capacity
to explicitly preserve non-relevant regions during the editing process. Building upon this insight,
we introduce the first MGT-based image editing framework, termed EditMGT. We first demonstrate that
MGT's cross-attention maps provide informative localization signals for localizing edit-relevant
regions and devise a multi-layer attention consolidation scheme that refines these maps to achieve
fine-grained and precise localization. On top of these adaptive localization results, we introduce
region-hold sampling, which restricts token flipping within low-attention areas to suppress spurious
edits, thereby confining modifications to the intended target regions and preserving the integrity
of surrounding non-target areas. To train EditMGT, we construct Crisp-2M, a high-resolution (>1024)
dataset spanning seven diverse editing categories. Without introducing additional parameters, we
adapt a pre-trained text-to-image MGT into an image editing model through attention injection.
Extensive experiments across four standard benchmarks demonstrate that, with fewer than 1B
parameters, our model achieves state-of-the-art image similarity performance while enabling faster
editing. Moreover, it delivers comparable or superior editing quality, with improvements of 3.6% and
17.6% on style change and style transfer tasks, respectively.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/4063 - EditMGT - Unleashing Potentials of Masked Generative Transformers in Image Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chow, Wei, Li, Linfeng, Kong, Lingdong, Li, Zefeng, Xu, Qi, Song, Hang, Ye, Tian, Wang, Xian, Bai, Jinbin, Xu, Shilin, Li, Xiangtai, Pan, Junting, Liu, Shaoteng, Zhou, Ran, Yang, Tianshu, Liu, Songhua

