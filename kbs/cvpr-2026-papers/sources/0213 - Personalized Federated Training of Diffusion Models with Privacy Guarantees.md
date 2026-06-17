---
doc_type: source
venue: CVPR 2026
paper_index: 213
---

# 0213. Personalized Federated Training of Diffusion Models with Privacy Guarantees

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Patel_Personalized_Federated_Training_of_Diffusion_Models_with_Privacy_Guarantees_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Patel_Personalized_Federated_Training_of_Diffusion_Models_with_Privacy_Guarantees_CVPR_2026_paper.pdf
- Authors: Patel, Kumar Kshitij, Jiang, Bingqing, Kabir, A F M Mahfuzul, Zhang, Weitong, Zou, Difan, Wang, Lingxiao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0213 - Personalized Federated Training of Diffusion Models with Privacy Guarantees]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

We propose a federated framework for training diffusion models on decentralized and private
datasets. The method learns a shared generative model alongside personalized client models, allowing
clients to benefit from cross-client structure while ensuring that the shared model cannot reproduce
any client's data on its own. We provide formal differential privacy guarantees for each client and
establish utility bounds for conditional generation under a Gaussian mixture model, showing that
collaboration improves sample quality relative to private non-collaborative training. Experiments on
CIFAR-10, Colorized MNIST, and CelebA support these results: the method generates high-fidelity
samples, improves performance on minority and underrepresented classes, and maintains strong
protection against membership inference, memorization, and reconstruction attacks.

