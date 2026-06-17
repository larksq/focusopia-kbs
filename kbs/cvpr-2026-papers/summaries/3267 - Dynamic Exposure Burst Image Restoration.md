---
doc_type: short
full_text: sources/3267 - Dynamic Exposure Burst Image Restoration.md
---

# 3267. Dynamic Exposure Burst Image Restoration

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dynamic Exposure Burst Image Restoration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Dynamic_Exposure_Burst_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Dynamic_Exposure_Burst_Image_Restoration_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/hdr-imaging|HDR Imaging]]
- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/3267 - Dynamic Exposure Burst Image Restoration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Woohyeok, Rim, Jaesung, Kim, Daeyeon, Cho, Sunghyun

