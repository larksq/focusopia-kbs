---
doc_type: source
venue: CVPR 2026
paper_index: 42
---

# 0042. Ultra Diffusion Poser: Diffusion-Based Human Motion Tracking from Sparse Inertial Sensors and Ranging-based Between-sensor Distances

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hollidt_Ultra_Diffusion_Poser_Diffusion-Based_Human_Motion_Tracking_from_Sparse_Inertial_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hollidt_Ultra_Diffusion_Poser_Diffusion-Based_Human_Motion_Tracking_from_Sparse_Inertial_CVPR_2026_paper.pdf
- Authors: Hollidt, Dominik, Bendinelli, Tommaso, Holz, Christian
- Local PDF: not downloaded

## Linked summary

- [[summaries/0042 - Ultra Diffusion Poser - Diffusion-Based Human Motion Tracking from Sparse Inertial Sensors and Ranging-based Between-sensor Distances]]

## Concepts

- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Abstract

Methods using inertial measurement units (IMUs) provide a wearable alternative to camera-based
motion capture. To mitigate drift from inertial signals, recent sparse inertial pose estimators
integrate inter-sensor distances measured by ultra-wideband (UWB) ranging. So far, UWB distances
have only been used as an additional input feature, ignoring the physical constraints they impose on
sensor positions. However, these distances can also be used to reconstruct the underlying 3D sensor
layout, which in turn provides more informative input for pose reconstruction. We propose Ultra
Diffusion Poser, a diffusion model that explicitly models these geometric constraints. It includes a
Spatial Layout Module that analytically reconstructs the 3D sensor positions from UWB measurements.
These sensor positions are used alongside IMU signals and UWB distances as a conditioning signal
during diffusion. Still, network predictions can violate inter-sensor distance measurements. To
address this, we introduce UWB-Diffusion Guidance, which encourages alignment between predicted
poses and measured distances during diffusion sampling. Together, these contributions enable our
model to achieve state-of-the-art performance, reducing joint position error by up to 22% over prior
work. Code can be found here https://github.com/eth-siplab/UltraDiffusionPoser.

