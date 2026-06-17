---
doc_type: source
venue: CVPR 2026
paper_index: 4015
---

# 4015. SelfHVD: Self-Supervised Handheld Video Deblurring

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_SelfHVD_Self-Supervised_Handheld_Video_Deblurring_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_SelfHVD_Self-Supervised_Handheld_Video_Deblurring_CVPR_2026_paper.pdf
- Authors: Xu, Honglei, Zhang, Zhilu, Fan, Junjie, Wu, Xiaohe, Zuo, Wangmeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/4015 - SelfHVD - Self-Supervised Handheld Video Deblurring]]

## Concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Abstract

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

