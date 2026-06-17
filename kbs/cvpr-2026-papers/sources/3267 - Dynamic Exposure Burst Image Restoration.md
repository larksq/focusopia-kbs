---
doc_type: source
venue: CVPR 2026
paper_index: 3267
---

# 3267. Dynamic Exposure Burst Image Restoration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Dynamic_Exposure_Burst_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Dynamic_Exposure_Burst_Image_Restoration_CVPR_2026_paper.pdf
- Authors: Kim, Woohyeok, Rim, Jaesung, Kim, Daeyeon, Cho, Sunghyun
- Local PDF: not downloaded

## Linked summary

- [[summaries/3267 - Dynamic Exposure Burst Image Restoration]]

## Concepts

- [[concepts/hdr-imaging|HDR Imaging]]
- [[concepts/image-restoration|Image Restoration]]

## Abstract

Burst image restoration aims to reconstruct a high-quality image from burst images, which are
typically captured using manually designed exposure settings.Although these exposure settings
significantly influence the final restoration performance, the problem of finding optimal exposure
settings has been overlooked.In this paper, we present Dynamic Exposure Burst Image Restoration
(DEBIR), a novel burst image restoration pipeline that enhances restoration quality by dynamically
predicting exposure times tailored to the shooting environment.In our pipeline, Burst Auto-Exposure
Network (BAENet) estimates the optimal exposure time for each burst image based on a preview image,
as well as motion magnitude and gain.Subsequently, a burst image restoration network reconstructs a
high-quality image from burst images captured using these optimal exposure times.For training, we
introduce a differentiable burst simulator and a three-stage training strategy. Our experiments
demonstrate that our pipeline achieves state-of-the-art restoration quality. Furthermore, we
validate the effectiveness of our approach on a real-world camera system, demonstrating its
practicality.

