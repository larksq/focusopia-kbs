---
doc_type: short
full_text: sources/0165 - CaptionFormer - Unified Segmentation, Tracking, and Captioning for Spatio-Temporal Objects.md
---

# 0165. CaptionFormer: Unified Segmentation, Tracking, and Captioning for Spatio-Temporal Objects

**Source type:** CVPR 2026 accepted paper
**Paper title:** CaptionFormer: Unified Segmentation, Tracking, and Captioning for Spatio-Temporal Objects
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fiastre_CaptionFormer_Unified_Segmentation_Tracking_and_Captioning_for_Spatio-Temporal_Objects_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fiastre_CaptionFormer_Unified_Segmentation_Tracking_and_Captioning_for_Spatio-Temporal_Objects_CVPR_2026_paper.pdf

## Abstract-backed summary

Dense Video Object Captioning (DVOC) is the task of jointly detecting, tracking, and captioning
object trajectories in a video, requiring the ability to understand spatio-temporal details and
describe them in natural language.Due to the complexity of the task and the high cost associated
with manual annotation, previous approaches resort to training strategies with limited data,
potentially leading to suboptimal performance.To circumvent this issue, we propose to generate
captions about spatio-temporally localized entities leveraging a state-of-the-art VLM, and extend
the LVIS and LV-VIS datasets with our synthetic captions (LVISCap and LV-VISCap). Moreover, we
introduce an end-to-end model, CaptionFormer, capable of jointly detecting, segmenting, tracking and
captioning object trajectories.With pretraining on LVISCap and LV-VISCap, CaptionFormer achieves
state-of-the-art DVOC results on three existing benchmarks, VidSTG, VLN and BenSMOT.

## Key concepts

- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0165 - CaptionFormer - Unified Segmentation, Tracking, and Captioning for Spatio-Temporal Objects]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fiastre, Gabriel, Yang, Antoine, Schmid, Cordelia

