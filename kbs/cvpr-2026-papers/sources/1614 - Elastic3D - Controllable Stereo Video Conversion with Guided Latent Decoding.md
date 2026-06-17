---
doc_type: source
venue: CVPR 2026
paper_index: 1614
---

# 1614. Elastic3D: Controllable Stereo Video Conversion with Guided Latent Decoding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Metzger_Elastic3D_Controllable_Stereo_Video_Conversion_with_Guided_Latent_Decoding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Metzger_Elastic3D_Controllable_Stereo_Video_Conversion_with_Guided_Latent_Decoding_CVPR_2026_paper.pdf
- Authors: Metzger, Nando, Truong, Prune, Bhat, Goutam, Schindler, Konrad, Tombari, Federico
- Local PDF: not downloaded

## Linked summary

- [[summaries/1614 - Elastic3D - Controllable Stereo Video Conversion with Guided Latent Decoding]]

## Concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

The growing demand for immersive 3D content calls for automated monocular-to-stereo video
conversion. We present a controllable, direct end-to-end method for upgrading a conventional video
to a binocular one. Our approach, based on (conditional) latent diffusion, avoids artifacts due to
explicit depth estimation and warping. The key to its high-quality stereo video output is a novel,
guided VAE decoder that ensures sharp and epipolar-consistent stereo video output. Moreover, our
method gives the user control over the strength of the stereo effect (respectively, the disparity
range) at inference time, via an intuitive, scalar tuning knob. Experiments on three different
datasets of real-world stereo videos show that our method outperforms both traditional warping-based
and recent warping-free baselines and sets a new standard for reliable, controllable stereo video
conversion. Please check the project page for the video samples: elastic3d.github.io

