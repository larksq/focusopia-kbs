---
doc_type: source
venue: CVPR 2026
paper_index: 997
---

# 0997. Scene-Centric Unsupervised Video Panoptic Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Reich_Scene-Centric_Unsupervised_Video_Panoptic_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Reich_Scene-Centric_Unsupervised_Video_Panoptic_Segmentation_CVPR_2026_paper.pdf
- Authors: Reich, Christoph, Hahn, Oliver, Araslanov, Nikita, Leal-Taixé, Laura, Rupprecht, Christian, Cremers, Daniel, Roth, Stefan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0997 - Scene-Centric Unsupervised Video Panoptic Segmentation]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Video panoptic segmentation (VPS) aims to jointly detect, segment, and track all objects while
partitioning the video into semantically consistent regions. We introduce the task setting of
unsupervised VPS, omitting any human supervision. Existing unsupervised scene understanding works
mainly focused on image segmentation tasks; the video domain remains underexplored. We propose
VideoCUPS, the first unsupervised VPS approach. VideoCUPS generates temporally consistent panoptic
video pseudo-labels from scene-centric videos by exploiting unsupervised depth, motion, and visual
cues. Training on these pseudo-labels using a novel Video DropLoss yields an accurate, unsupervised
VPS model. To benchmark progress, we introduce a comprehensive evaluation protocol and four
competitive baselines, extending state-of-the-art unsupervised panoptic image and instance video
segmentation models to VPS. VideoCUPS outperforms all baselines and demonstrates strong
label-efficient learning. With VideoCUPS, our evaluation protocol, and baselines, we provide a
strong foundation for future research on unsupervised VPS.

