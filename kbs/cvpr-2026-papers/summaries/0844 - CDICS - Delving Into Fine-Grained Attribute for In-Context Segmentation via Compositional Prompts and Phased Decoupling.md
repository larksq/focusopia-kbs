---
doc_type: short
full_text: sources/0844 - CDICS - Delving Into Fine-Grained Attribute for In-Context Segmentation via Compositional Prompts and Phased Decoupling.md
---

# 0844. CDICS: Delving Into Fine-Grained Attribute for In-Context Segmentation via Compositional Prompts and Phased Decoupling

**Source type:** CVPR 2026 accepted paper
**Paper title:** CDICS: Delving Into Fine-Grained Attribute for In-Context Segmentation via Compositional Prompts and Phased Decoupling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_CDICS_Delving_Into_Fine-Grained_Attribute_for_In-Context_Segmentation_via_Compositional_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_CDICS_Delving_Into_Fine-Grained_Attribute_for_In-Context_Segmentation_via_Compositional_CVPR_2026_paper.pdf

## Abstract-backed summary

In-Context Learning (ICL) has shown great effectiveness in developing generalist image segmentation
models. Its significant advantage over text-based descriptions is the ability to convey intricate
visual appearance details through simple reference images. However, finding a perfectly matching
single example for real-world rare and complex concepts is difficult. Moreover, existing methods are
largely confined to semantic or instance-level understanding of the reference image, struggling to
express more precise segmentation needs through the input. To address this, we propose CDICS, a
novel framework that leverages Compositional prompts and phased task Decoupling to achieve
compositional prompt-controlled In-Context Segmentation. Our method introduces compositional prompts
derived from reference prompts, combining semantic, part and color images to dynamically define
segmentation targets. To effectively fuse this control information, ensure synergy while suppressing
interference, and mitigate feature coupling risks, our decoupled two-stage architecture firstly
performs coarse-grained semantic localization, then refines the result using compositional
appearance prompts to precisely match the specified attributes. This design extends traditional
in-context segmentation, enabling it to support compositional prompts. Additionally, we
reconstructed two datasets and their benchmarks to acquire data with part-color-specific attributes.
Our method demonstrates superior performance on the compositional prompt-controlled in-context
segmentation task. It also extends the capabilities of existing in-context segmentation, and makes
an attempt toward real-world fine-grained segmentation.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0844 - CDICS - Delving Into Fine-Grained Attribute for In-Context Segmentation via Compositional Prompts and Phased Decoupling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Zhiyu, Sheng, Dianmo, Chu, Qi, Chen, Shilong, Gong, Tao, Wei, Zhou, Yu, Nenghai

