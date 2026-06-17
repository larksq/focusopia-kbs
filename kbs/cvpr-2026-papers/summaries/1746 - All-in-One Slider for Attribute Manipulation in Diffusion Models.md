---
doc_type: short
full_text: sources/1746 - All-in-One Slider for Attribute Manipulation in Diffusion Models.md
---

# 1746. All-in-One Slider for Attribute Manipulation in Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** All-in-One Slider for Attribute Manipulation in Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_All-in-One_Slider_for_Attribute_Manipulation_in_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_All-in-One_Slider_for_Attribute_Manipulation_in_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-image (T2I) diffusion models have made significant strides in generating high-quality
images. However, progressively manipulating certain attributes of generated images to meet the
desired user expectations remains challenging, particularly for content with rich details, such as
human faces. Some studies have attempted to address this by training slider modules. However, they
follow a One-for-One manner, where an independent slider is trained for each attribute, requiring
additional training whenever a new attribute is introduced. This not only results in parameter
redundancy accumulated by sliders but also restricts the flexibility of practical applications and
the scalability of attribute manipulation. To address this issue, we introduce the All-in-One
Slider, a lightweight module that decomposes the text embedding space into sparse, semantically
meaningful attribute directions. Once trained, it functions as a general-purpose slider, enabling
interpretable and fine-grained continuous control over various attributes. Moreover, by recombining
the learned directions, the All-in-One Slider supports zero-shot manipulation of unseen attributes
(e.g., races and celebrities) and the composition of multiple attributes. Extensive experiments
demonstrate that our method enables accurate and scalable attribute manipulation, achieving notable
improvements compared to previous methods. Furthermore, our method can be extended to integrate with
the inversion framework to perform attribute manipulation on real images, broadening its
applicability to various real-world scenarios. The code and trained model will be released.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1746 - All-in-One Slider for Attribute Manipulation in Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ye, Weixin, Zhu, Hongguang, Wang, Wei, Liu, Yahui, Wang, Mengyu, Nie, Xuecheng

