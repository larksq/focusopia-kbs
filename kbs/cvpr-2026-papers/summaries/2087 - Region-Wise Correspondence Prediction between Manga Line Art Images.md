---
doc_type: short
full_text: sources/2087 - Region-Wise Correspondence Prediction between Manga Line Art Images.md
---

# 2087. Region-Wise Correspondence Prediction between Manga Line Art Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** Region-Wise Correspondence Prediction between Manga Line Art Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Region-Wise_Correspondence_Prediction_between_Manga_Line_Art_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Region-Wise_Correspondence_Prediction_between_Manga_Line_Art_Images_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding region-wise correspondences between manga line art images is fundamental for
high-level manga processing, supporting downstream tasks such as line art colorization and
in-between frame generation. Unlike natural images that contain rich visual cues, manga line art
consists only of sparse black-and-white strokes, making it challenging to determine which regions
correspond across images. In this work, we introduce a new task: predicting region-wise
correspondence between raw manga line art images without any annotations. To address this problem,
we propose a Transformer-based framework trained on large-scale, automatically generated region
correspondences. The model learns to suppress noisy matches and strengthen consistent structural
relationships, resulting in robust patch-level feature alignment within and across images. During
inference, our method segments each line art and establishes coherent region-level correspondences
through edge-aware clustering and region matching. We construct manually annotated benchmarks for
evaluation, and experiments across multiple datasets demonstrate both high patch-level accuracy and
strong region-level correspondence performance, achieving 78.4-84.4% region-level accuracy. These
results highlight the potential of our method for real-world manga and animation applications.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/point-tracking|Point Tracking]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/2087 - Region-Wise Correspondence Prediction between Manga Line Art Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yingxuan, Mao, Jiafeng, Qiu, Qianru, Matsui, Yusuke

