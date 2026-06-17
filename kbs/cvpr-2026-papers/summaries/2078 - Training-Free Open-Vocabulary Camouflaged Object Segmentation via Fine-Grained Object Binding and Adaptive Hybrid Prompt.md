---
doc_type: short
full_text: sources/2078 - Training-Free Open-Vocabulary Camouflaged Object Segmentation via Fine-Grained Object Binding and Adaptive Hybrid Prompt.md
---

# 2078. Training-Free Open-Vocabulary Camouflaged Object Segmentation via Fine-Grained Object Binding and Adaptive Hybrid Prompt

**Source type:** CVPR 2026 accepted paper
**Paper title:** Training-Free Open-Vocabulary Camouflaged Object Segmentation via Fine-Grained Object Binding and Adaptive Hybrid Prompt
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ren_Training-Free_Open-Vocabulary_Camouflaged_Object_Segmentation_via_Fine-Grained_Object_Binding_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ren_Training-Free_Open-Vocabulary_Camouflaged_Object_Segmentation_via_Fine-Grained_Object_Binding_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language models (e.g., CLIP) facilitate the development of open-vocabulary camouflaged object
segmentation (OVCOS), but existing methods still rely on mask annotations for fully-supervised
training. In contrast, the training-free paradigm can rapidly process unseen data, representing a
highly promising solution. However, in camouflage scenarios, existing training-free methods utilize
sparse textual prompts and ignore the category similarity between visual patches, leading to
inadequate object binding capability. To alleviate these issues, we propose a fine-grained object
binding and adaptive hybrid prompt framework for training-free OVCOS. The framework first employs
multimodal large language models (MLLMs) to explicitly model fine-grained textual descriptions of
camouflaged objects and background. Building on this, we construct a semantic probe to decouple
object and background features and explicitly model category similarity between visual patches via
semantic consistency ranking, thereby achieving accurate object binding. Subsequently, we propose an
entropy-guided text embedding adjustment strategy to adjust textual embeddings, aiming to further
enhance fine-grained object binding. Finally, we utilize an adaptive hybrid prompt generation
strategy to generate hybrid prompts, assisting SAM in accurately segmenting camouflaged objects.
Experimental results on the OVCamo benchmark demonstrate that our method achieves excellent
performance, significantly surpassing the advanced training-free ResCLIP.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Source note

- [[sources/2078 - Training-Free Open-Vocabulary Camouflaged Object Segmentation via Fine-Grained Object Binding and Adaptive Hybrid Prompt]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ren, Peng, Jiang, Cheng, Yang, Chuande, Sun, Fuming, Bai, Tian

