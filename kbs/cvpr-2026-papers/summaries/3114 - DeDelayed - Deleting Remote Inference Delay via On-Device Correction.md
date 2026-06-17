---
doc_type: short
full_text: sources/3114 - DeDelayed - Deleting Remote Inference Delay via On-Device Correction.md
---

# 3114. DeDelayed: Deleting Remote Inference Delay via On-Device Correction

**Source type:** CVPR 2026 accepted paper
**Paper title:** DeDelayed: Deleting Remote Inference Delay via On-Device Correction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jacobellis_DeDelayed_Deleting_Remote_Inference_Delay_via_On-Device_Correction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jacobellis_DeDelayed_Deleting_Remote_Inference_Delay_via_On-Device_Correction_CVPR_2026_paper.pdf

## Abstract-backed summary

Video comprises the vast majority of bits that are generated daily, and is the primary signal
driving current innovations in robotics, remote sensing, and wearable technology. Yet, the most
powerful video understanding models are too expensive for the resource-constrained platforms used in
these applications. One approach is to offload inference to the cloud; this gives access to GPUs
capable of processing high-resolution videos in real time. But even with reliable, high-bandwidth
communication channels, the combined latency of video encoding, model inference, and round-trip
communication prohibits use for certain real-time applications. The alternative is to use fully
local inference; but this places extreme constraints on computational and power costs, requiring
smaller models and lower resolution, leading to degraded accuracy. To address these challenges, we
propose DeDelayed, a real-time inference system that divides computation between a remote model
operating on delayed video frames and a local model with access to the current frame. The remote
model is trained to make predictions on anticipated future frames, which the local model
incorporates into its prediction for the current frame. The local and remote models are jointly
optimized with an autoencoder that limits the transmission bitrate required by the available
downlink communication channel. We evaluate DeDelayed on the task of real-time streaming video
segmentation using the BDD100k driving dataset. For a round trip delay of 100 ms, DeDelayed improves
performance by 6.4 mIoU compared to fully local inference and 9.8 mIoU compared to remote
inference---an equivalent improvement to using a model ten times larger. We release our training
code, pretrained models, and python library at https://github.com/InterDigitalInc/dedelayed .

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/3114 - DeDelayed - Deleting Remote Inference Delay via On-Device Correction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jacobellis, Dan, Ulhaq, Mateen, Racapé, Fabien, Choi, Hyomin, Yadwadkar, Neeraja J.

