---
doc_type: short
full_text: sources/2806 - Efficient Real-Time Raw-to-Raw Denoising for Extreme Low-Light Ultra HD Video on Mobile Devices.md
---

# 2806. Efficient Real-Time Raw-to-Raw Denoising for Extreme Low-Light Ultra HD Video on Mobile Devices

**Source type:** CVPR 2026 accepted paper
**Paper title:** Efficient Real-Time Raw-to-Raw Denoising for Extreme Low-Light Ultra HD Video on Mobile Devices
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pochimireddy_Efficient_Real-Time_Raw-to-Raw_Denoising_for_Extreme_Low-Light_Ultra_HD_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pochimireddy_Efficient_Real-Time_Raw-to-Raw_Denoising_for_Extreme_Low-Light_Ultra_HD_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advancements in deep neural networks (DNNs) have significantly improved visual quality of
camera captures under low-light (<10lx) conditions, yet visual quality in extreme low-light (<1lx)
remains inadequate. Existing DNN models are computationally intensive and suffer from large
processing times, making them impractical for real-time enhancement of high-resolution video.
Consequently, Ultra HD (UHD) videos (4K/8K) captured in extreme low-light environments exhibit
elevated noise and diminished detail. Developing DNN-based solutions for UHD video enhancement faces
challenges including paired dataset creation, temporal consistency, and efficient deployment under
strict latency (<33ms) and power constraints (<250mA for 30fps video).We present a comprehensive
methodology for developing a real-time raw to raw denoising solution for UHD video in extreme
low-light, designed for seamless integration into existing ISP pipelines. Unlike ISP-replacement
approaches, our solution enhances commercial camera stacks across sensor platforms. Our framework
comprises: (1) Diverse dataset creation methodology; (2) A low-complexity model architecture
optimized for mobile compute elements; (3) Efficient training and post-training optimizations
(reparameterization, restructuring, quantization) to meet latency constraints while ensuring
high-quality output. The result is a power-efficient real-time raw to raw video denoiser that
improves extreme low-light video quality while preserving downstream ISP behavior.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]

## Source note

- [[sources/2806 - Efficient Real-Time Raw-to-Raw Denoising for Extreme Low-Light Ultra HD Video on Mobile Devices]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pochimireddy, Charantej, Sahoo, Subhasmita, Verma, Apoorva, Shyam, Palavalli, Malviya, Swapnil, Sarvesh, Sarvesh, Gadde, Raj

