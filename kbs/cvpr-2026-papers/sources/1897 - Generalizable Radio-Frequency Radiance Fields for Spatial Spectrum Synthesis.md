---
doc_type: source
venue: CVPR 2026
paper_index: 1897
---

# 1897. Generalizable Radio-Frequency Radiance Fields for Spatial Spectrum Synthesis

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Generalizable_Radio-Frequency_Radiance_Fields_for_Spatial_Spectrum_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Generalizable_Radio-Frequency_Radiance_Fields_for_Spatial_Spectrum_Synthesis_CVPR_2026_paper.pdf
- Authors: Yang, Kang, Chen, Yuning, Du, Wan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1897 - Generalizable Radio-Frequency Radiance Fields for Spatial Spectrum Synthesis]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/hdr-imaging|HDR Imaging]]

## Abstract

We present GRaF, Generalizable Radio-Frequency (RF) Radiance Fields, a framework that models RF
signal propagation to synthesize spatial spectra at arbitrary transmitter or receiver locations,
where each spectrum measures signal power across all surrounding directions at the receiver. Unlike
state-of-the-art methods that adapt vanilla Neural Radiance Fields (NeRF) to the RF domain with
scene-specific training, GRaF generalizes across scenes to synthesize spectra. To enable this, we
prove an interpolation theory in the RF domain: the spatial spectrum from a transmitter can be
approximated using spectra from geographically proximate transmitters. Building on this theory, GRaF
comprises two components: (i) a geometry-aware Transformer encoder that captures spatial
correlations from neighboring transmitters to learn a scene-independent latent RF radiance field,
and (ii) a neural ray tracing algorithm that estimates spectrum reception at the receiver.
Experimental results demonstrate that GRaF outperforms existing methods on single-scene benchmarks
and achieves state-of-the-art performance on unseen scene layouts.

