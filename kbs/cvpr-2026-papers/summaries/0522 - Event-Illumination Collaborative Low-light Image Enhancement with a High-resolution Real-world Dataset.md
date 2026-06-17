---
doc_type: short
full_text: sources/0522 - Event-Illumination Collaborative Low-light Image Enhancement with a High-resolution Real-world Dataset.md
---

# 0522. Event-Illumination Collaborative Low-light Image Enhancement with a High-resolution Real-world Dataset

**Source type:** CVPR 2026 accepted paper
**Paper title:** Event-Illumination Collaborative Low-light Image Enhancement with a High-resolution Real-world Dataset
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Event-Illumination_Collaborative_Low-light_Image_Enhancement_with_a_High-resolution_Real-world_Dataset_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Event-Illumination_Collaborative_Low-light_Image_Enhancement_with_a_High-resolution_Real-world_Dataset_CVPR_2026_paper.pdf

## Abstract-backed summary

Event-based low-light image enhancement (LIE) methods mainly focus on incorporating high dynamic
range (HDR) information from events while overlooking the essential global illumination in images
and the inherent noise sensitivity of event signals in real-world scenarios. To address these
issues, we propose EIC-LIE, an event-illumination collaborative LIE framework. Concretely, we first
design an Event-Illumination Collaborative Interaction (EICI) module, which contains two key
processes: forward gathering, which gathers HDR features across varying lighting conditions, and
backward injection, which provides complementary content for illumination and event
representations.Next, we introduce an Illumination-aware Event Filter (IAEF) that dynamically
reduces event noise based on brightness statistics derived from images. Additionally, we build a
beam-splitter-based hybrid imaging system to collect high-quality event-image pairs with temporal
synchronization from dynamic scenes, providing the first high-resolution, real-world event-based LIE
dataset.Extensive experiments show that our EIC-LIE outperforms state-of-the-art methods on five
real-world and synthetic datasets, significantly surpassing previous methods with improvements of up
to 1.24dB in PSNR and 0.069 in SSIM. The code and dataset are released at
https://github.com/QUEAHREN/EIC-LIE.

## Key concepts

- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/image-fusion|Image Fusion]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/low-light-image-enhancement|Low-Light Image Enhancement]]

## Source note

- [[sources/0522 - Event-Illumination Collaborative Low-light Image Enhancement with a High-resolution Real-world Dataset]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Senyan, Sun, Zhijing, Liu, Kean, Lu, Xin, Jiang, Ruixuan, Fu, Xueyang, Zha, Zheng-Jun

