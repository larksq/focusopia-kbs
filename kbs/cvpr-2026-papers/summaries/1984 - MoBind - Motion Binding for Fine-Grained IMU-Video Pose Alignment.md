---
doc_type: short
full_text: sources/1984 - MoBind - Motion Binding for Fine-Grained IMU-Video Pose Alignment.md
---

# 1984. MoBind: Motion Binding for Fine-Grained IMU-Video Pose Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** MoBind: Motion Binding for Fine-Grained IMU-Video Pose Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nguyen_MoBind_Motion_Binding_for_Fine-Grained_IMU-Video_Pose_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nguyen_MoBind_Motion_Binding_for_Fine-Grained_IMU-Video_Pose_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

We aim to learn a joint representation between inertial measurement unit (IMU) signals and 2D pose
sequences extracted from video, enabling accurate cross-modal retrieval, temporal synchronization,
subject and body-part localization, and action recognition. To this end, we introduce MoBind, a
hierarchical contrastive learning framework designed to address three challenges: (1) filtering out
irrelevant visual background, (2) modeling structured multi-sensor IMU configurations, and (3)
achieving fine-grained, sub-second temporal alignment. To isolate motion-relevant cues, MoBind
aligns IMU signals with skeletal motion sequences rather than raw pixels. We further decompose
full-body motion into local body-part trajectories, pairing each with its corresponding IMU to
enable semantically grounded multi-sensor alignment. To capture detailed temporal correspondence,
MoBind employs a hierarchical contrastive strategy that first aligns token-level temporal segments,
then fuses local (body-part) alignment with global (body-wide) motion aggregation. Evaluated on mRi,
TotalCapture, and EgoHumans, MoBind consistently outperforms strong baselines across all four tasks,
demonstrating robust fine-grained temporal alignment while preserving coarse semantic consistency
across modalities.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/video-text-retrieval|Video-Text Retrieval]]

## Source note

- [[sources/1984 - MoBind - Motion Binding for Fine-Grained IMU-Video Pose Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nguyen, Duc Duy, Chin, Tat-Jun, Hoai, Minh

