---
doc_type: short
full_text: sources/3110 - Beyond the Global Scores - Fine-Grained Token Grounding as a Robust Detector of LVLM Hallucinations.md
---

# 3110. Beyond the Global Scores: Fine-Grained Token Grounding as a Robust Detector of LVLM Hallucinations

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond the Global Scores: Fine-Grained Token Grounding as a Robust Detector of LVLM Hallucinations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nguyen_Beyond_the_Global_Scores_Fine-Grained_Token_Grounding_as_a_Robust_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nguyen_Beyond_the_Global_Scores_Fine-Grained_Token_Grounding_as_a_Robust_CVPR_2026_paper.pdf

## Abstract-backed summary

Large vision-language models (LVLMs) achieve strong performance on visual reasoning tasks but remain
highly susceptible to hallucination. Existing detection methods predominantly rely on coarse,
whole-image measures of how an object token relates to the input image. This global strategy is
limited: hallucinated tokens may exhibit weak but widely scattered correlations across many local
regions, which aggregate into deceptively high overall relevance, thus evading the current global
hallucination detectors. We begin with a simple yet critical observation: a faithful object token
must be strongly grounded in a specific image region. Building on this insight, we introduce a
patch-level hallucination detection framework that examines fine-grained token-level interactions
across model layers. Our analysis uncovers two characteristic signatures of hallucinated tokens: (i)
they yield diffuse, non-localized attention patterns, in contrast to the compact, well-focused
attention and (ii) they fail to exhibit meaningful semantic alignment with any visual region. Guided
by these findings, we develop a lightweight and interpretable detection method that leverages
patch-level statistical features, combined with hidden-layer representations. Our approach achieves
up to 90% accuracy in token-level hallucination detection, demonstrating the superiority of
fine-grained structural analysis for detecting hallucinations.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3110 - Beyond the Global Scores - Fine-Grained Token Grounding as a Robust Detector of LVLM Hallucinations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nguyen, Tuan Dung, Ho, Minh Khoi, Chen, Qi, Xie, Yutong, Nguyen, Cam-Tu, Nguyen, Minh Khoi, Nguyen, Dang Huy Pham, van den Hengel, Anton, Verjans, Johan, Le Nguyen, Phi, Phan, Vu Minh Hieu

