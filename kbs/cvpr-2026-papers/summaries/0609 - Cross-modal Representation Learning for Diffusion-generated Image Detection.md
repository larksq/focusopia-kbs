---
doc_type: short
full_text: sources/0609 - Cross-modal Representation Learning for Diffusion-generated Image Detection.md
---

# 0609. Cross-modal Representation Learning for Diffusion-generated Image Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cross-modal Representation Learning for Diffusion-generated Image Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gong_Cross-modal_Representation_Learning_for_Diffusion-generated_Image_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gong_Cross-modal_Representation_Learning_for_Diffusion-generated_Image_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Source note

- [[sources/0609 - Cross-modal Representation Learning for Diffusion-generated Image Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gong, Tao, Wang, Dayong, Chu, Qi, Liu, Bin, Yu, Nenghai

