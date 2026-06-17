---
doc_type: short
full_text: sources/3512 - VoDaSuRe - A Large-Scale Dataset Revealing Domain Shift in Volumetric Super-Resolution.md
---

# 3512. VoDaSuRe: A Large-Scale Dataset Revealing Domain Shift in Volumetric Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** VoDaSuRe: A Large-Scale Dataset Revealing Domain Shift in Volumetric Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hoeg_VoDaSuRe_A_Large-Scale_Dataset_Revealing_Domain_Shift_in_Volumetric_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hoeg_VoDaSuRe_A_Large-Scale_Dataset_Revealing_Domain_Shift_in_Volumetric_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in volumetric super-resolution (SR) have demonstrated strong performance in medical
and scientific imaging, with transformer- and CNN-based approaches achieving impressive results even
at extreme scaling factors. In this work, we show that much of this performance stems from training
on downsampled data rather than real low-resolution scans. This reliance on downsampling is partly
driven by the scarcity of paired high- and low-resolution 3D datasets. To address this, we introduce
VoDaSuRe, a large-scale volumetric dataset containing paired high- and low-resolution scans. When
training models on VoDaSuRe, we reveal a significant discrepancy: SR models trained on downsampled
data produce substantially sharper predictions than those trained on real low-resolution scans,
which smooth fine structures. Conversely, applying models trained on downsampled data to real scans
preserves more structure but is inaccurate. Our findings suggest that current SR methods are
overstated - when applied to real data, they do not recover structures lost in low-resolution scans
and instead predict a smoothed average. We argue that progress in deep learning-based volumetric SR
requires datasets with paired real scans of high complexity, such as VoDaSuRe. Our dataset and code
are publicly available through: https://augusthoeg.github.io/VoDaSuRe/

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/3512 - VoDaSuRe - A Large-Scale Dataset Revealing Domain Shift in Volumetric Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Høeg, August Leander, Bardenfleth, Sophia Wiinberg, Kjer, Hans Martin, Dyrby, Tim Bjørn, Dahl, Vedrana Andersen, Dahl, Anders Bjorholm

