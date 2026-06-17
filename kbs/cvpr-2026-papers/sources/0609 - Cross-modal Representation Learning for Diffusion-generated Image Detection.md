---
doc_type: source
venue: CVPR 2026
paper_index: 609
---

# 0609. Cross-modal Representation Learning for Diffusion-generated Image Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gong_Cross-modal_Representation_Learning_for_Diffusion-generated_Image_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gong_Cross-modal_Representation_Learning_for_Diffusion-generated_Image_Detection_CVPR_2026_paper.pdf
- Authors: Gong, Tao, Wang, Dayong, Chu, Qi, Liu, Bin, Yu, Nenghai
- Local PDF: not downloaded

## Linked summary

- [[summaries/0609 - Cross-modal Representation Learning for Diffusion-generated Image Detection]]

## Concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Abstract

The astonishing proficiency and unprecedented level of realism of diffusion models in creating and
manipulating images have undoubtedly drawn concerns.Many methods have been proposed to detect
generated images. Typically, they usually take RGB images as input, and use backbones like ResNet,
CLIP visual encoder to extract features. Even though these backbones are capable to detect fake
images, they are mainly designed to extract the high-level semantic information, rather than
inherently designed for fake image detection. To this end, in this paper, we want to optimize the
embedding space tailored for detecting fake images via representation learning. We notice that
Neighboring Pixel Relationships (NPR) is capable to capture the intrinsic forgery clues, which means
that NPR may be a good input to perform representation learning that aims at learning the embedding
space tailored for detecting fake images.Therefore, we leverage features from both RGB modality and
NPR modality to perform two proposed representation learning methods, Cross-Modal Contrastive
Learning (CMCL) and Cross-Modal Mutual Distillation (CMMD), in order to learn the forgery-aware
embedding space. The CMCL boosts the discrimination of features between real and fake images, while
the CMMD simultaneously transfers the learned knowledge between two modalities, being able to learn
compact features within the intra-class. CMCL and CMMD work collaboratively so that each modality
learns a more comprehensive forgery-aware representation to distinguish real and fake
images.Extensive experiments on GenImage, DRCT-2M, and Co-Spy-Bench datasets show that our method
achieves state-of-the-art results.

