---
doc_type: short
full_text: sources/1635 - PrivateEyes - Gaze-Preserving Anonymization for Data Sharing.md
---

# 1635. PrivateEyes: Gaze-Preserving Anonymization for Data Sharing

**Source type:** CVPR 2026 accepted paper
**Paper title:** PrivateEyes: Gaze-Preserving Anonymization for Data Sharing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gupta_PrivateEyes_Gaze-Preserving_Anonymization_for_Data_Sharing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gupta_PrivateEyes_Gaze-Preserving_Anonymization_for_Data_Sharing_CVPR_2026_paper.pdf

## Abstract-backed summary

Eye images captured from wearable devices such as head-mounted displays (HMDs) contain identifiable
biometric cues, posing significant challenges for safe data sharing. Existing eye anonymization
techniques often degrade downstream performance, particularly gaze estimation while still retaining
iris-recognizable features. Although these methods aim to anonymize the iris, they introduce
noticeable visual artifacts that reduce image fidelity. To address these limitations, we propose
PrivateEyes, a privacy-preserving framework that synthesizes anonymized yet gaze-consistent eye
images. Our approach employs a three-stage pipeline: (1) a deep segmentation network that isolates
semantic eye regions and provides structural control signals for synthesis, (2) a pose estimation
network (PEN) trained on anatomically accurate synthetic eye renders to infer precise eye pose, and
(3) a conditional diffusion model that reconstructs realistic, anonymized eye images conditioned on
segmentation and pose. Extensive experiments across multiple benchmark datasets show that
PrivateEyes achieves superior gaze-estimation accuracy compared to state-of-the-art anonymization
baselines, improving performance by over 10% while reducing iris-recognition accuracy by ~50%. Our
method also produces higher-fidelity images compared to other existing approaches. By enabling
task-preserving and privacy-secure sharing of eye images, PrivateEyes supports responsible research
and development in AR/VR and other gaze-driven applications.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/egocentric-vision|Egocentric Vision]]
- [[concepts/privacy-preserving-vision|Privacy-Preserving Vision]]

## Source note

- [[sources/1635 - PrivateEyes - Gaze-Preserving Anonymization for Data Sharing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gupta, Surabhi, Muthumariappan, Dinesh Prabhu, Das, Biplab, Rajagopal, Anoop Kolar, Iyer, Kiran Nanjunda, Seo, Donghwan

