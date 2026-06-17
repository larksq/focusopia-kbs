---
doc_type: short
full_text: sources/2370 - Neurodynamics-Driven Coupled Neural P Systems for Multi-Focus Image Fusion.md
---

# 2370. Neurodynamics-Driven Coupled Neural P Systems for Multi-Focus Image Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Neurodynamics-Driven Coupled Neural P Systems for Multi-Focus Image Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Neurodynamics-Driven_Coupled_Neural_P_Systems_for_Multi-Focus_Image_Fusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Neurodynamics-Driven_Coupled_Neural_P_Systems_for_Multi-Focus_Image_Fusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-focus image fusion (MFIF) is a crucial technique in image processing, with a key challenge
being the generation of decision maps with precise boundaries. However, traditional methods based on
heuristic rules and deep learning methods with black-box networks are difficult to generate
high-quality decision maps. To overcome this challenge, we introduce neurodynamics-driven coupled
neural P (CNP) systems, which are biological neural computation models inspired by spiking
mechanisms, to enhance the accuracy of decision maps. Specifically, we first conduct an in-depth
analysis of the model's neurodynamics to identify the constraints between the network parameters and
the input signals. This solid analysis avoids abnormal continuous firing of neurons and ensures the
model accurately distinguishes between focused and unfocused regions, generating high-quality
decision maps for MFIF. Based on this analysis, we propose a Neurodynamics-Driven CNP Fusion model
(ND-CNPFuse) tailored for the challenging MFIF task. Unlike current ideas of decision map
generation, ND-CNPFuse distinguishes between focused and unfocused regions by mapping the source
image into interpretable spike matrices. By comparing the number of spikes, an accurate decision map
can be generated directly without any post-processing. Extensive experimental results show that
ND-CNPFuse achieves new state-of-the-art performance on four classical MFIF datasets, including
Lytro, MFFW, MFI-WHU, and Real-MFF. The code is available at https://github.com/MorvanLi/ND-CNPFuse.

## Key concepts

- [[concepts/image-fusion|Image Fusion]]

## Source note

- [[sources/2370 - Neurodynamics-Driven Coupled Neural P Systems for Multi-Focus Image Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Bo, Lei, Yunkuo, Bao, Tingting, Yan, Hang, Wang, Yaxian, Fu, Weiping, Zhang, Lingling, Liu, Jun

