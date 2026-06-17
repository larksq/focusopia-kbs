---
doc_type: short
full_text: sources/0991 - BridgeTA - Bridging the Representation Gap in Knowledge Distillation Via Teacher Assistant for Bird�s Eye View Map Segmentation.md
---

# 0991. BridgeTA: Bridging the Representation Gap in Knowledge Distillation Via Teacher Assistant for Bird�s Eye View Map Segmentation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** BridgeTA: Bridging the Representation Gap in Knowledge Distillation Via Teacher Assistant for Bird�s Eye View Map Segmentation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.09599v2
- PDF: https://arxiv.org/pdf/2508.09599v2

## Abstract-backed summary

Bird's-Eye-View (BEV) map segmentation is one of the most important and challenging tasks in
autonomous driving. Camera-only approaches have drawn attention as cost-effective alternatives to
LiDAR, but they still fall behind LiDAR-Camera (LC) fusion-based methods. Knowledge Distillation
(KD) has been explored to narrow this gap, but existing methods mainly enlarge the student model by
mimicking the teacher's architecture, leading to higher inference cost. To address this issue, we
introduce BridgeTA, a cost-effective distillation framework to bridge the representation gap between
LC fusion and Camera-only models through a Teacher Assistant (TA) network while keeping the
student's architecture and inference cost unchanged. A lightweight TA network combines the BEV
representations of the teacher and student, creating a shared latent space that serves as an
intermediate representation. To ground the framework theoretically, we derive a distillation loss
using Young's Inequality, which decomposes the direct teacher-student distillation path into
teacher-TA and TA-student dual paths, stabilizing optimization and strengthening knowledge transfer.
Extensive experiments on the challenging nuScenes dataset demonstrate the effectiveness of our
method, achieving an improvement of 4.2% mIoU over the Camera-only baseline, up to 45% higher than
the improvement of other state-of-the-art KD methods.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/but-they|But They]]
- [[concepts/has-been|Has Been]]

## Source note

- [[sources/0991 - BridgeTA - Bridging the Representation Gap in Knowledge Distillation Via Teacher Assistant for Bird�s Eye View Map Segmentation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Beomjun Kim, Suhan Woo, Sejong Heo, Euntai Kim

