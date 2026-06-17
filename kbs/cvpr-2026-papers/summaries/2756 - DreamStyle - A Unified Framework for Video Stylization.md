---
doc_type: short
full_text: sources/2756 - DreamStyle - A Unified Framework for Video Stylization.md
---

# 2756. DreamStyle: A Unified Framework for Video Stylization

**Source type:** CVPR 2026 accepted paper
**Paper title:** DreamStyle: A Unified Framework for Video Stylization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_DreamStyle_A_Unified_Framework_for_Video_Stylization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_DreamStyle_A_Unified_Framework_for_Video_Stylization_CVPR_2026_paper.pdf

## Abstract-backed summary

Video stylization, an important downstream task of video generation models, has not yet been
thoroughly explored. Its input style conditions typically include text, style image, and stylized
first frame. Each condition has a characteristic advantage: text is more flexible, style image
provides a more accurate visual anchor, and stylized first frame makes long-video stylization
feasible. However, existing methods are largely confined to a single type of style condition, which
limits their scope of application. Additionally, their lack of high-quality datasets leads to style
inconsistency and temporal flicker. To address these limitations, we introduce DreamStyle, a unified
framework for video stylization, supporting (1) text-guided, (2) style-image-guided, and (3)
first-frame-guided video stylization, accompanied by a well-designed data curation pipeline to
acquire high-quality paired video data. DreamStyle is built on a vanilla Image-to-Video (I2V) model
and trained using a Low-Rank Adaptation (LoRA) with token-specific up matrices that reduces the
confusion among different condition tokens. Both qualitative and quantitative evaluations
demonstrate that DreamStyle is competent in all three video stylization tasks, and outperforms the
competitors in style consistency and video quality.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2756 - DreamStyle - A Unified Framework for Video Stylization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Mengtian, Chen, Jinshu, Zhao, Songtao, Feng, Wanquan, Tu, Pengqi, He, Qian

