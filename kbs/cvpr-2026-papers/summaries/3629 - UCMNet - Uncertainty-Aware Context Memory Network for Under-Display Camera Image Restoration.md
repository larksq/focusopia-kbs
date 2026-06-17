---
doc_type: short
full_text: sources/3629 - UCMNet - Uncertainty-Aware Context Memory Network for Under-Display Camera Image Restoration.md
---

# 3629. UCMNet: Uncertainty-Aware Context Memory Network for Under-Display Camera Image Restoration

**Source type:** CVPR 2026 accepted paper
**Paper title:** UCMNet: Uncertainty-Aware Context Memory Network for Under-Display Camera Image Restoration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_UCMNet_Uncertainty-Aware_Context_Memory_Network_for_Under-Display_Camera_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_UCMNet_Uncertainty-Aware_Context_Memory_Network_for_Under-Display_Camera_Image_Restoration_CVPR_2026_paper.pdf

## Abstract-backed summary

Under-display cameras (UDCs) allow for full-screen designs by positioning the imaging sensor
underneath the display. Nonetheless, light diffraction and scattering through the various display
layers result in spatially varying and complex degradations, which significantly reduce
high-frequency details. Current PSF-based physical modeling techniques and frequency-separation
networks are effective at reconstructing low-frequency structures and maintaining overall color
consistency. However, they still face challenges in recovering fine details when dealing with
complex, spatially varying degradation. To solve this problem, we propose a lightweight
Uncertainty-aware Context-Memory Network (UCMNet), for UDC image restoration. Unlike previous
methods that apply uniform restoration, UCMNet performs uncertainty-aware adaptive processing to
restore high-frequency details in regions with varying degradations. The estimated uncertainty maps,
learned through an uncertainty-driven loss, quantify spatial uncertainty induced by diffraction and
scattering, and guide the Memory Bank to retrieve region-adaptive context from the Context Bank.
This process enables effective modeling of the non-uniform degradation characteristics inherent to
UDC imaging. Leveraging this uncertainty as a prior, UCMNet achieves state-of-the-art performance on
multiple benchmarks with 30% fewer parameters than previous models. Project page:
https://kdhrick2222.github.io/projects/UCMNet.

## Key concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3629 - UCMNet - Uncertainty-Aware Context Memory Network for Under-Display Camera Image Restoration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Daehyun, Kim, Youngmin, Oh, Yoon Ju, Kim, Tae Hyun

