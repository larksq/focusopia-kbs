---
doc_type: short
full_text: sources/1897 - Generalizable Radio-Frequency Radiance Fields for Spatial Spectrum Synthesis.md
---

# 1897. Generalizable Radio-Frequency Radiance Fields for Spatial Spectrum Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generalizable Radio-Frequency Radiance Fields for Spatial Spectrum Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Generalizable_Radio-Frequency_Radiance_Fields_for_Spatial_Spectrum_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Generalizable_Radio-Frequency_Radiance_Fields_for_Spatial_Spectrum_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/hdr-imaging|HDR Imaging]]

## Source note

- [[sources/1897 - Generalizable Radio-Frequency Radiance Fields for Spatial Spectrum Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Kang, Chen, Yuning, Du, Wan

