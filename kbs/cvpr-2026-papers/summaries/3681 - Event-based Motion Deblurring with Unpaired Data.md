---
doc_type: short
full_text: sources/3681 - Event-based Motion Deblurring with Unpaired Data.md
---

# 3681. Event-based Motion Deblurring with Unpaired Data

**Source type:** CVPR 2026 accepted paper
**Paper title:** Event-based Motion Deblurring with Unpaired Data
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cho_Event-based_Motion_Deblurring_with_Unpaired_Data_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cho_Event-based_Motion_Deblurring_with_Unpaired_Data_CVPR_2026_paper.pdf

## Abstract-backed summary

Event cameras provide high-temporal-resolution, motion-centric measurements that remain reliable
under fast motion and challenging illumination, making them a promising sensing modality for motion
deblurring. However, existing deblurring methods typically require large-scale paired blur--sharp
datasets, which are extremely difficult to obtain in real-world settings, especially when an
additional modality such as events is involved. In this work, we introduce EMP, an event-based
motion deblurring framework that operates entirely in an unpaired setting, removing the need for
aligned blur--sharp supervision. EMP bridges the disjoint blur and sharp domains through event
information and leverages two complementary training mechanisms tailored to the unpaired regime: (1)
an event-based physical prior with confidence masking that provides reliable self-supervisory
signals for blurry inputs, and (2) a generative blur modeling process that extracts blur-related
frequency-domain cues from blur--event pairs and transfers them to sharp images to synthesize
realistic blur. Together, these mechanisms enable stable and effective deblurring without paired
labels. Extensive experiments on various real event datasets, including REBlur, EventAid, and
HighREV, show that EMP outperforms existing unpaired baselines and achieves performance competitive
with paired methods.

## Key concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/3681 - Event-based Motion Deblurring with Unpaired Data]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cho, Hoonhee, Jeong, Yuhwan, Yoon, Kuk-Jin

