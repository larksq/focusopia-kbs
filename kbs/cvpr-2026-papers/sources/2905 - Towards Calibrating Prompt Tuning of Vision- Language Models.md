---
doc_type: source
venue: CVPR 2026
paper_index: 2905
---

# 2905. Towards Calibrating Prompt Tuning of Vision- Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sharifdeen_Towards_Calibrating_Prompt_Tuning_of_Vision-_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sharifdeen_Towards_Calibrating_Prompt_Tuning_of_Vision-_Language_Models_CVPR_2026_paper.pdf
- Authors: Sharifdeen, Ashshak, Shamshad, Fahad, Munir, Muhammad Akhtar, Basu, Abhishek, Ismithdeen, Mohamed, Jeyamohan, Jeyapriyan, Silva, Chathurika, Nandakumar, Karthik, Khan, Muhammad Haris
- Local PDF: not downloaded

## Linked summary

- [[summaries/2905 - Towards Calibrating Prompt Tuning of Vision- Language Models]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Prompt tuning of large-scale vision-language models such as CLIP enables efficienttask adaptation
without updating model weights. However, it often leads to poorconfidence calibration and unreliable
predictive uncertainty. We address thisproblem by proposing a calibration framework that enhances
predictive reliabilitywhile preserving the geometry of the pretrained CLIP embedding space, which
isrequired for robust generalization. Our approach extends the standard cross-entropyloss with two
complementary regularizers: (1) a mean-variance margin penalty thatstabilizes inter-class logit
margins by maximizing their average while minimizingdispersion, mitigating underconfidence and
overconfidence spikes; and (2) a textmoment-matching loss that aligns the first and second moments
of tuned textembeddings with their frozen CLIP counterparts, preserving semantic dispersioncrucial
for generalization. Through extensive experiments across 7 prompt-tuningmethods and 11 diverse
datasets, we demonstrate that our approach significantlyreduces the Expected Calibration Error (ECE)
compared to competitive calibrationtechniques on both base and novel classes.

