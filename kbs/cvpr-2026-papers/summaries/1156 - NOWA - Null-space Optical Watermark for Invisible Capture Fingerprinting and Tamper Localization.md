---
doc_type: short
full_text: sources/1156 - NOWA - Null-space Optical Watermark for Invisible Capture Fingerprinting and Tamper Localization.md
---

# 1156. NOWA: Null-space Optical Watermark for Invisible Capture Fingerprinting and Tamper Localization

**Source type:** CVPR 2026 accepted paper
**Paper title:** NOWA: Null-space Optical Watermark for Invisible Capture Fingerprinting and Tamper Localization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Vargas_NOWA_Null-space_Optical_Watermark_for_Invisible_Capture_Fingerprinting_and_Tamper_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Vargas_NOWA_Null-space_Optical_Watermark_for_Invisible_Capture_Fingerprinting_and_Tamper_CVPR_2026_paper.pdf

## Abstract-backed summary

Ensuring the authenticity and ownership of digital images is increasingly challenging as modern
editing tools enable highly realistic forgeries. Existing image protection systems mainly rely on
digital watermarking, which is susceptible to sophisticated digital attacks. To address this
limitation, we propose a hybrid optical-digital framework that incorporates physical authentication
cues during image formation and preserves them through a learned reconstruction process. At the
optical level, a phase mask in the camera aperture produces a Null-space Optical Watermark (NOWA)
that lies in the Null Space of the imaging operator and therefore remains invisible in the captured
image. Then, a Null-Space Network (NSN) performs measurement-consistent reconstruction that delivers
high-quality protected images while preserving the NOWA signature. The proposed design enables
tamper localization by projecting the image onto the camera's null space and detecting pixel-level
inconsistencies. Our design preserves perceptual quality, resists common degradations such as
compression, and establishes a structural security asymmetry: without access to the optical or NSN
parameters, adversaries cannot forge the NOWA signature. Experiments with simulations and a
prototype camera demonstrate competitive performance in terms of image quality preservation and
tamper localization accuracy compared to state-of-the-art digital watermarking and learning-based
authentication methods.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/watermarking|Watermarking]]

## Source note

- [[sources/1156 - NOWA - Null-space Optical Watermark for Invisible Capture Fingerprinting and Tamper Localization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Vargas, Edwin, Lopez, Jhon, Arguello, Henry, Veeraraghavan, Ashok

