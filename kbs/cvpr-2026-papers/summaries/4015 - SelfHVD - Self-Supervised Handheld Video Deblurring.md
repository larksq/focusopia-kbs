---
doc_type: short
full_text: sources/4015 - SelfHVD - Self-Supervised Handheld Video Deblurring.md
---

# 4015. SelfHVD: Self-Supervised Handheld Video Deblurring

**Source type:** CVPR 2026 accepted paper
**Paper title:** SelfHVD: Self-Supervised Handheld Video Deblurring
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_SelfHVD_Self-Supervised_Handheld_Video_Deblurring_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_SelfHVD_Self-Supervised_Handheld_Video_Deblurring_CVPR_2026_paper.pdf

## Abstract-backed summary

Shooting video with handheld shooting devices often results in blurry frames due to shaking hands
and other instability factors. Although previous video deblurring methods have achieved impressive
progress, they still struggle to perform satisfactorily on real-world handheld video due to the blur
domain gap between training and testing data. To address the issue, we propose a self-supervised
method for handheld video deblurring, which is driven by sharp clues in the video. First, to train
the deblurring model, we extract the sharp clues from the video and take them as misalignment labels
of neighboring blurry frames. Second, to improve the deblurring ability of the model, we propose a
novel Self-Enhanced Video Deblurring (SEVD) method to create higher-quality paired video data.
Third, we propose a Self-Constrained Spatial Consistency Maintenance (SCSCM) method to regularize
the model, preventing position shifts between the output and input frames. Moreover, we construct
synthetic and real-world handheld video datasets for handheld video deblurring. Extensive
experiments on these and other common real-world datasets demonstrate that our method significantly
outperforms existing self-supervised ones. The code and datasets are publicly available at
https://cshonglei.github.io/SelfHVD.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/4015 - SelfHVD - Self-Supervised Handheld Video Deblurring]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Honglei, Zhang, Zhilu, Fan, Junjie, Wu, Xiaohe, Zuo, Wangmeng

