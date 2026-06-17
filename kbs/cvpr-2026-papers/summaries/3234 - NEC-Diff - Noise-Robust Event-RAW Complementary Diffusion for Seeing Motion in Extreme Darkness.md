---
doc_type: short
full_text: sources/3234 - NEC-Diff - Noise-Robust Event-RAW Complementary Diffusion for Seeing Motion in Extreme Darkness.md
---

# 3234. NEC-Diff: Noise-Robust Event-RAW Complementary Diffusion for Seeing Motion in Extreme Darkness

**Source type:** CVPR 2026 accepted paper
**Paper title:** NEC-Diff: Noise-Robust Event-RAW Complementary Diffusion for Seeing Motion in Extreme Darkness
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_NEC-Diff_Noise-Robust_Event-RAW_Complementary_Diffusion_for_Seeing_Motion_in_Extreme_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_NEC-Diff_Noise-Robust_Event-RAW_Complementary_Diffusion_for_Seeing_Motion_in_Extreme_CVPR_2026_paper.pdf

## Abstract-backed summary

High-quality imaging of dynamic scenes in extremely low-light conditions is highly challenging.
Photon scarcity induces severe noise and texture loss, causing significant image degradation. Event
cameras, featuring a high dynamic range (120 dB) and high sensitivity to motion, serve as powerful
complements to conventional cameras by offering crucial cues for preserving subtle textures.
However, most existing approaches emphasize texture recovery from events, while paying little
attention to image noise or the intrinsic noise of events themselves, which ultimately hinders
accurate pixel reconstruction under photon-starved conditions. In this work, we propose NEC-Diff, a
novel diffusion-based event-RAW hybrid imaging framework that extracts reliable information from
heavily noisy signals to reconstruct fine scene structures. The framework is driven by two key
insights: (1) combining the linear light-response property of RAW images with the brightness-change
nature of events to establish a physics-driven constraint for robust dual-modal denoising; and (2)
dynamically estimating the SNR of both modalities based on denoising results to guide adaptive
feature fusion, thereby injecting reliable cues into the diffusion process for high-fidelity visual
reconstruction. Furthermore, we construct the REAL (Raw and Event Acquired in Low-light) dataset
which provides 47,800 pixel-aligned low-light RAW images, events, and high-quality references under
0.001-0.8 lux illumination. Extensive experiments demonstrate the superiority of NEC-Diff under
extreme darkness.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/low-light-image-enhancement|Low-Light Image Enhancement]]

## Source note

- [[sources/3234 - NEC-Diff - Noise-Robust Event-RAW Complementary Diffusion for Seeing Motion in Extreme Darkness]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Haoyue, Xu, Jinghan, Feng, Luxin, Zhou, Hanyu, Zhao, Haozhi, Chang, Yi, Yan, Luxin

