---
doc_type: short
full_text: sources/3074 - Statistical Characteristic-Guided Denoising for Rapid High-Resolution Transmission Electron Microscopy Imaging.md
---

# 3074. Statistical Characteristic-Guided Denoising for Rapid High-Resolution Transmission Electron Microscopy Imaging

**Source type:** CVPR 2026 accepted paper
**Paper title:** Statistical Characteristic-Guided Denoising for Rapid High-Resolution Transmission Electron Microscopy Imaging
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Statistical_Characteristic-Guided_Denoising_for_Rapid_High-Resolution_Transmission_Electron_Microscopy_Imaging_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Statistical_Characteristic-Guided_Denoising_for_Rapid_High-Resolution_Transmission_Electron_Microscopy_Imaging_CVPR_2026_paper.pdf

## Abstract-backed summary

High-Resolution Transmission Electron Microscopy (HRTEM) enables atomic-scale observation of
nucleation dynamics, which boosts the studies of advanced solid materials. Nonetheless, due to the
millisecond-scale rapid change of nucleation, it requires short-exposure rapid imaging, leading to
severe noise that obscures atomic positions. In this work, we propose a statistical
characteristic-guided denoising network, which utilizes statistical characteristics to guide the
denoising process in both spatial and frequency domains. In the spatial domain, we present spatial
deviation-guided weighting to select appropriate convolution operations for each spatial position
based on deviation characteristic. In the frequency domain, we present frequency band-guided
weighting to enhance signals and suppress noise based on band characteristics. We also develop an
HRTEM-specific noise calibration method and generate a dataset with disordered structures and
realistic HRTEM image noises. It can ensure the denoising performance of models on real images for
nucleation observation. Experiments on synthetic and real data show our method outperforms the
state-of-the-art methods in HRTEM image denoising, with effectiveness in the localization downstream
task. Code will be available at https://github.com/HeasonLee/SCGN.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/3074 - Statistical Characteristic-Guided Denoising for Rapid High-Resolution Transmission Electron Microscopy Imaging]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Hesong, Wu, Ziqi, Shao, Ruiwen, Fu, Ying

