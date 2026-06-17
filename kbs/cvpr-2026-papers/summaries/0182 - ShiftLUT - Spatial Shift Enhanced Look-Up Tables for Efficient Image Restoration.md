---
doc_type: short
full_text: sources/0182 - ShiftLUT - Spatial Shift Enhanced Look-Up Tables for Efficient Image Restoration.md
---

# 0182. ShiftLUT: Spatial Shift Enhanced Look-Up Tables for Efficient Image Restoration

**Source type:** CVPR 2026 accepted paper
**Paper title:** ShiftLUT: Spatial Shift Enhanced Look-Up Tables for Efficient Image Restoration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zeng_ShiftLUT_Spatial_Shift_Enhanced_Look-Up_Tables_for_Efficient_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zeng_ShiftLUT_Spatial_Shift_Enhanced_Look-Up_Tables_for_Efficient_Image_Restoration_CVPR_2026_paper.pdf

## Abstract-backed summary

Look-Up Table based methods have emerged as a promising direction for efficient image restoration
tasks. Recent LUT-based methods focus on improving their performance by expanding the receptive
field. However, they inevitably introduce extra computational and storage overhead, which hinders
their deployment in edge devices.To address this issue, we propose ShiftLUT, a novel framework that
attains the largest receptive field among all LUT-based methods while maintaining high efficiency.
Our key insight lies in three complementary components. First, Learnable Spatial Shift module (LSS)
is introduced to expand the receptive field by applying learnable, channel-wise spatial offsets on
feature maps. Second, we propose an asymmetric dual-branch architecture that allocates more
computation to the information-dense branch, substantially reducing inference latency without
compromising restoration quality.Finally, we incorporate a feature-level LUT compression strategy
called Error-bounded Adaptive Sampling (EAS) to minimize the storage overhead.Compared to the
previous state-of-the-art method TinyLUT, ShiftLUT achieves a 3.8xlarger receptive field and
improves an average PSNR by over 0.21 dB across multiple standard benchmarks, while maintaining a
small storage size and inference time.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/0182 - ShiftLUT - Spatial Shift Enhanced Look-Up Tables for Efficient Image Restoration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zeng, Xiaolong, Yu, Yitong, Xiong, Shiyao, Hao, Jinhua, Sun, Ming, Zhou, Chao, Wang, Bin

