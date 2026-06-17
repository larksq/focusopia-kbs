---
doc_type: short
full_text: sources/3955 - Editprint - General Digital Image Forensics via Editing Fingerprint with Self-Augmentation Training.md
---

# 3955. Editprint: General Digital Image Forensics via Editing Fingerprint with Self-Augmentation Training

**Source type:** CVPR 2026 accepted paper
**Paper title:** Editprint: General Digital Image Forensics via Editing Fingerprint with Self-Augmentation Training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Editprint_General_Digital_Image_Forensics_via_Editing_Fingerprint_with_Self-Augmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Editprint_General_Digital_Image_Forensics_via_Editing_Fingerprint_with_Self-Augmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Digital image forensics can ensure information credibility in tasks like camera source
identification (CSI), synthetic image detection (SID), and social network provenance (SNP). These
tasks typically rely on image processing history clues left by in-camera operations, post-capture
editing, or synthetic generation. However, most existing forensic methods have obvious limitations:
1) they often only focus on camera-specific traces (e.g., the well-known PRNU), and 2) they demand a
substantial amount of annotated training data. To address these constraints, we propose Editprint, a
novel general forensic feature that captures highly diverse in- and out-camera processing history
clues with minimal unlabeled training data. Ideally, we expect that any images undergoing the same
imaging, editing, and transmission processes would yield identical Editprints, and vice versa. To
model the in- and out-camera operations, we devise an online editing pool based on self-augmentation
strategies. Requiring only minimal (e.g., 10) training data, the editing pool can simulate massive
(e.g., 10^\text 7 ) editing chains and traces arising from the in-camera processing and the
subsequent out-camera operations. To ensure that Editprint exhibits high discriminative capabilities
across various editing chains, we propose using textual descriptions of these chains as labels and
supervising their Editprints through language-guided contrastive learning. Extensive experiments
show Editprint outperforms existing self-supervised forensics, particularly in non-camera
applications such as SNP and SID. We hope that Editprint would inspire the forensic community and
serve as a novel benchmark for self-supervised forensics.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/digital-image-forensics|Digital Image Forensics]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]

## Source note

- [[sources/3955 - Editprint - General Digital Image Forensics via Editing Fingerprint with Self-Augmentation Training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Haiwei, Li, Kemou, Li, Yuanman, Zhou, Jiantao

