---
doc_type: short
full_text: sources/0620 - Electromagnetic Inverse Scattering from a Single Transmitter.md
---

# 0620. Electromagnetic Inverse Scattering from a Single Transmitter

**Source type:** CVPR 2026 accepted paper
**Paper title:** Electromagnetic Inverse Scattering from a Single Transmitter
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_Electromagnetic_Inverse_Scattering_from_a_Single_Transmitter_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cheng_Electromagnetic_Inverse_Scattering_from_a_Single_Transmitter_CVPR_2026_paper.pdf

## Abstract-backed summary

Electromagnetic Inverse Scattering Problems (EISP) seek to reconstruct relative permittivity from
scattered fields and are fundamental to applications like medical imaging. This inverse process is
inherently ill-posed and highly nonlinear, making it particularly challenging, especially under
sparse transmitter setups, e.g., with only one transmitter. While recent machine learning-based
approaches have shown promising results, they often rely on time-consuming, case-specific
optimization and perform poorly under sparse transmitter setups. To address these limitations, we
revisit EISP from a data-driven perspective. The scarcity of transmitters leads to an insufficient
amount of measured data, which fails to capture adequate physical information for stable inversion.
Accordingly, we propose a fully end-to-end and data-driven framework that predicts the relative
permittivity of scatterers from measured fields, leveraging data distribution priors to compensate
for the incomplete information from sparse measurements. This design enables data-driven training
and feed-forward prediction of relative permittivity while maintaining strong robustness to
transmitter sparsity. Extensive experiments show that our method outperforms state-of-the-art
approaches in reconstruction accuracy and robustness. Notably, we demonstrate, for the first time,
high-quality reconstruction from a single transmitter. This work advances practical electromagnetic
imaging by providing a new, cost-effective paradigm to inverse scattering. Code and models are
released at https://gomenei.github.io/SingleTX-EISP/.

## Key concepts

- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]

## Source note

- [[sources/0620 - Electromagnetic Inverse Scattering from a Single Transmitter]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cheng, Yizhe, Tian, Chunxun, Wang, Haoru, Zhu, Wentao, Ma, Xiaoxuan, Wang, Yizhou

