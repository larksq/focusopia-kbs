---
doc_type: source
venue: CVPR 2026
paper_index: 1222
---

# 1222. Learning Latent Transmission and Glare Maps for Lens Veiling Glare Removal

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qian_Learning_Latent_Transmission_and_Glare_Maps_for_Lens_Veiling_Glare_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qian_Learning_Latent_Transmission_and_Glare_Maps_for_Lens_Veiling_Glare_CVPR_2026_paper.pdf
- Authors: Qian, Xiaolong, Jiang, Qi, Sun, Lei, Yu, Zongxi, Yang, Kailun, Wu, Peixuan, Zhou, Jiacheng, Gao, Yao, Ma, Yaoguang, Yang, Ming-Hsuan, Wang, Kaiwei
- Local PDF: not downloaded

## Linked summary

- [[summaries/1222 - Learning Latent Transmission and Glare Maps for Lens Veiling Glare Removal]]

## Concepts

- [[concepts/image-restoration|Image Restoration]]

## Abstract

Beyond the commonly recognized optical aberrations, the imaging performance of simplified optical
systems--including single-lens and metalens designs--is often further degraded by veiling glare
caused by stray-light scattering from non-ideal optical surfaces and coatings, particularly in
complex real-world environments.This compound degradation undermines traditional lens aberration
correction yet remains underexplored. A major challenge is that conventional scattering models
(e.g., for dehazing) fail to fit veiling glare due to its spatial-varying and depth-independent
nature.Consequently, paired high-quality data are difficult to prepare via simulation, hindering
application of data-driven veiling glare removal models.To this end, we propose VeilGen, a
generative model that learns to simulate veiling glare by estimating its underlying optical
transmission and glare maps in an unsupervised manner from target images, regularized by Stable
Diffusion (SD)-based priors.VeilGen enables paired dataset generation with realistic compound
degradation of optical aberrations and veiling glare, while also providing the estimated latent
optical transmission and glare maps to guide the veiling glare removal process.We further introduce
DeVeiler, a restoration network trained with a reversibility constraint, which utilizes the
predicted latent maps to guide an inverse process of the learned scattering model.Extensive
experiments on challenging compact optical systems demonstrate that our approach delivers superior
restoration quality and physical fidelity compared with existing methods.These suggest that VeilGen
reliably synthesizes realistic veiling glare, and its learned latent maps effectively guide the
restoration process in DeVeiler. All code and datasets will be publicly released.

